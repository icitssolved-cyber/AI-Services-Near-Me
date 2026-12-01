import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { auth, BOOTSTRAP_ADMIN_EMAIL, db, googleProvider } from '../lib/firebase';
import {
  checkIsUserInAdminsCollection,
  fetchPublicPublishedPortfolioVideos,
  fetchPublicVerifiedTestimonials,
  type StoredPortfolioVideo,
  type StoredTestimonial,
} from '../lib/firestoreApi';
import {
  DEFAULT_CONTACT_CONFIG,
  DEFAULT_LEGAL_DOCS,
  DEFAULT_PRICING_CONFIG,
  INITIAL_MARKETPLACE_PRODUCTS,
  type LegalDocsConfig,
  type MarketplaceProductItem,
  type PricingConfigPayload,
  type PublicContactConfig,
} from '../data/marketplaceData';
import { INITIAL_ARTICLES, type ResourceArticle } from '../data/articlesData';
import { SERVICES_CATALOG, type ServiceDetail } from '../data/servicesData';

export interface AnalyticsPublicConfig {
  googleAnalyticsId: string;
  googleSearchConsoleTag: string;
}

interface SiteContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  contactConfig: PublicContactConfig;
  pricingConfig: PricingConfigPayload;
  legalDocs: LegalDocsConfig;
  analyticsConfig: AnalyticsPublicConfig;
  services: ServiceDetail[];
  products: MarketplaceProductItem[];
  portfolioVideos: StoredPortfolioVideo[];
  articles: ResourceArticle[];
  verifiedTestimonials: StoredTestimonial[];
  refreshPublicContent: () => Promise<void>;
}

const SiteContext = createContext<SiteContextValue | undefined>(undefined);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const [contactConfig, setContactConfig] = useState<PublicContactConfig>(DEFAULT_CONTACT_CONFIG);
  const [pricingConfig, setPricingConfig] = useState<PricingConfigPayload>(DEFAULT_PRICING_CONFIG);
  const [legalDocs, setLegalDocs] = useState<LegalDocsConfig>(DEFAULT_LEGAL_DOCS);
  const [analyticsConfig, setAnalyticsConfig] = useState<AnalyticsPublicConfig>({
    googleAnalyticsId: '',
    googleSearchConsoleTag: '',
  });
  const [services, setServices] = useState<ServiceDetail[]>(SERVICES_CATALOG);
  const [products, setProducts] = useState<MarketplaceProductItem[]>(INITIAL_MARKETPLACE_PRODUCTS);
  const [portfolioVideos, setPortfolioVideos] = useState<StoredPortfolioVideo[]>([]);
  const [articles, setArticles] = useState<ResourceArticle[]>(INITIAL_ARTICLES);
  const [verifiedTestimonials, setVerifiedTestimonials] = useState<StoredTestimonial[]>([]);

  const refreshPublicContent = useCallback(async () => {
    try {
      const [contentSnap, servicesSnap, productsSnap, articlesSnap, videosList, testimonialsList] =
        await Promise.all([
          getDocs(collection(db, 'publicContent')).catch(() => null),
          getDocs(collection(db, 'services')).catch(() => null),
          getDocs(collection(db, 'products')).catch(() => null),
          getDocs(query(collection(db, 'articles'), where('published', '==', true))).catch(
            () => null
          ),
          fetchPublicPublishedPortfolioVideos(),
          fetchPublicVerifiedTestimonials(),
        ]);

      if (contentSnap && !contentSnap.empty) {
        contentSnap.docs.forEach((docSnap) => {
          const data = docSnap.data();
          if (data.sectionKey === 'contact_info' && data.payload) {
            setContactConfig({ ...DEFAULT_CONTACT_CONFIG, ...data.payload });
          } else if (data.sectionKey === 'pricing_config' && data.payload) {
            setPricingConfig({ ...DEFAULT_PRICING_CONFIG, ...data.payload });
          } else if (data.sectionKey === 'legal_docs' && data.payload) {
            setLegalDocs({ ...DEFAULT_LEGAL_DOCS, ...data.payload });
          } else if (data.sectionKey === 'analytics_public' && data.payload) {
            setAnalyticsConfig({
              googleAnalyticsId: String(data.payload.googleAnalyticsId || ''),
              googleSearchConsoleTag: String(data.payload.googleSearchConsoleTag || ''),
            });
          }
        });
      }

      if (servicesSnap && !servicesSnap.empty) {
        const overrides = new Map<string, Record<string, unknown>>();
        servicesSnap.docs.forEach((d) => {
          const data = d.data();
          if (typeof data.slug === 'string') {
            overrides.set(data.slug, data);
          }
        });
        setServices(
          SERVICES_CATALOG.map((svc) => {
            const ov = overrides.get(svc.slug);
            if (!ov) return svc;
            const avail =
              ov.availability === 'available_now' ||
              ov.availability === 'under_development' ||
              ov.availability === 'consultation_only'
                ? ov.availability
                : svc.availability;
            const labelMap = {
              available_now: 'Available Now',
              consultation_only: 'Available via Consultation',
              under_development: 'Under Development',
            };
            return {
              ...svc,
              navTitle: typeof ov.title === 'string' && ov.title ? ov.title : svc.navTitle,
              shortDescription:
                typeof ov.shortDescription === 'string' && ov.shortDescription
                  ? ov.shortDescription
                  : svc.shortDescription,
              availability: avail,
              availabilityLabel: labelMap[avail],
            };
          })
        );
      }

      if (productsSnap && !productsSnap.empty) {
        const firestoreProducts: MarketplaceProductItem[] = productsSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            name: data.name || '',
            category: data.category || 'AI Agents',
            description: data.description || '',
            features: Array.isArray(data.features) ? data.features : [],
            priceDisplay: data.priceDisplay || 'Coming Soon',
            subscriptionFrequency: data.subscriptionFrequency || 'tbd',
            imageUrl: data.imageUrl || '',
            demoVideoUrl: data.demoVideoUrl || '',
            availabilityStatus: data.availabilityStatus || 'coming_soon',
            checkoutEnabled: Boolean(data.checkoutEnabled),
          };
        });
        const mergedMap = new Map<string, MarketplaceProductItem>();
        INITIAL_MARKETPLACE_PRODUCTS.forEach((p) => mergedMap.set(p.id, p));
        firestoreProducts.forEach((p) => mergedMap.set(p.id, p));
        setProducts(Array.from(mergedMap.values()));
      }

      if (articlesSnap && !articlesSnap.empty) {
        const firestoreArticles: ResourceArticle[] = articlesSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            slug: data.slug || d.id,
            title: data.title || '',
            category: data.category || 'AI Fundamentals',
            excerpt: data.excerpt || '',
            readTime: data.readTime || '5 min read',
            publishedDate: data.publishedDate || '2026-11-30',
            featured: Boolean(data.featured),
            published: Boolean(data.published),
            relatedServiceSlug: data.relatedServiceSlug || '/ai-services',
            relatedServiceLabel: 'Explore Related AI Services',
            content: data.content || '',
          };
        });
        const bySlug = new Map<string, ResourceArticle>();
        INITIAL_ARTICLES.forEach((a) => bySlug.set(a.slug, a));
        firestoreArticles.forEach((a) => bySlug.set(a.slug, a));
        setArticles(Array.from(bySlug.values()));
      }

      setPortfolioVideos(videosList);
      setVerifiedTestimonials(testimonialsList);
    } catch {
      // Fall back cleanly to built-in content if Firestore is unavailable
    }
  }, []);

  useEffect(() => {
    void refreshPublicContent();
  }, [refreshPublicContent]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser && currentUser.emailVerified) {
        if (currentUser.email === BOOTSTRAP_ADMIN_EMAIL) {
          setIsAdmin(true);
        } else {
          const inAdmins = await checkIsUserInAdminsCollection(currentUser.uid);
          setIsAdmin(inAdmins);
        }
      } else {
        setIsAdmin(false);
      }
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  // Inject Google Search Console meta tag if configured by admin
  useEffect(() => {
    const tagVal = analyticsConfig.googleSearchConsoleTag.trim();
    if (!tagVal) return;
    let metaEl = document.querySelector('meta[name="google-site-verification"]');
    if (!metaEl) {
      metaEl = document.createElement('meta');
      metaEl.setAttribute('name', 'google-site-verification');
      document.head.appendChild(metaEl);
    }
    metaEl.setAttribute('content', tagVal);
  }, [analyticsConfig.googleSearchConsoleTag]);

  const signInWithGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
  }, []);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
  }, []);

  return (
    <SiteContext.Provider
      value={{
        user,
        authReady,
        isAdmin,
        signInWithGoogle,
        signOutUser,
        contactConfig,
        pricingConfig,
        legalDocs,
        analyticsConfig,
        services,
        products,
        portfolioVideos,
        articles,
        verifiedTestimonials,
        refreshPublicContent,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSite must be used inside SiteProvider');
  }
  return ctx;
}
