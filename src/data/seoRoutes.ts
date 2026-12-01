import { SERVICES_CATALOG } from './servicesData.ts';
import { INDUSTRIES_CATALOG } from './industriesData.ts';
import { INITIAL_ARTICLES } from './articlesData.ts';

export interface SeoRouteMeta {
  path: string;
  title: string;
  description: string;
  robots?: string;
  schemaType?: 'Organization' | 'Service' | 'Article' | 'WebPage';
  serviceName?: string;
  breadcrumbs: { name: string; path: string }[];
  includeInSitemap: boolean;
  priority?: string;
}

const STATIC_SEO_ROUTES: SeoRouteMeta[] = [
  {
    path: '/',
    title: 'AI Services Near Me | Artificial Intelligence. Real Business Solutions.',
    description:
      'Done-for-you AI customer acquisition, automated customer follow-up, AI video generation, and Automotive AI BDC solutions by IC Solutions Inc. Serving businesses nationwide from Phoenixville, PA.',
    schemaType: 'Organization',
    breadcrumbs: [{ name: 'Home', path: '/' }],
    includeInSitemap: true,
    priority: '1.0',
  },
  {
    path: '/ai-services',
    title: 'AI Services for Small & Medium Businesses | AI Services Near Me',
    description:
      'Explore done-for-you AI services including AI customer acquisition, follow-up automation, AI video generation, AI consulting, and Automotive AI BDC workflows.',
    schemaType: 'Service',
    serviceName: 'Business AI Services & Automation',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'AI Services', path: '/ai-services' },
    ],
    includeInSitemap: true,
    priority: '0.9',
  },
  {
    path: '/automotive-ai-bdc',
    title: 'Automotive AI BDC & Dealership Follow-Up Solutions | AI Services Near Me',
    description:
      'AI-powered BDC and customer follow-up solutions for automotive dealerships: missed-call analysis, hot/warm/cold prioritization, 30-to-180-day reactivation, and salesperson approval controls.',
    schemaType: 'Service',
    serviceName: 'Automotive AI BDC Solution',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'AI Services', path: '/ai-services' },
      { name: 'Automotive AI BDC', path: '/automotive-ai-bdc' },
    ],
    includeInSitemap: true,
    priority: '0.9',
  },
  {
    path: '/industries',
    title: 'Industries We Serve with Practical AI Solutions | AI Services Near Me',
    description:
      'See how AI Services Near Me supports automotive dealerships, real estate agents, contractors, roofing companies, retail stores, e-commerce brands, and small business owners.',
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Industries', path: '/industries' },
    ],
    includeInSitemap: true,
    priority: '0.8',
  },
  {
    path: '/ai-products',
    title: 'AI Products Marketplace & Automation Solutions | AI Services Near Me',
    description:
      'Browse scalable AI agents, business automation kits, AI marketing tools, digital templates, prompt packages, and upcoming AI training courses.',
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'AI Products', path: '/ai-products' },
    ],
    includeInSitemap: true,
    priority: '0.8',
  },
  {
    path: '/how-it-works',
    title: 'How Our Done-for-You AI Solutions Work | AI Services Near Me',
    description:
      'Learn our four-step process: Free Consultation, Customized AI Strategy, Implementation & Testing, and Ongoing Support—no technical experience required.',
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'How It Works', path: '/how-it-works' },
    ],
    includeInSitemap: true,
    priority: '0.8',
  },
  {
    path: '/pricing',
    title: 'AI Services Pricing & Custom Proposals | AI Services Near Me',
    description:
      'Explore AI Starter Solutions, AI Business Growth Solutions, and Custom AI Enterprise Solutions. Request a clear, tailored quote or book a free consultation.',
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Pricing', path: '/pricing' },
    ],
    includeInSitemap: true,
    priority: '0.8',
  },
  {
    path: '/resources',
    title: 'AI Business Resources, Guides & Articles | AI Services Near Me',
    description:
      'Read practical, jargon-free guides on AI services, lead generation, automated customer follow-up, AI sales agents, Automotive AI BDC, and AI video marketing.',
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Resources', path: '/resources' },
    ],
    includeInSitemap: true,
    priority: '0.8',
  },
  {
    path: '/about',
    title: 'About AI Services Near Me | A Division of IC Solutions Inc.',
    description:
      'Headquartered in Phoenixville, Pennsylvania and serving businesses nationwide, AI Services Near Me makes practical artificial intelligence accessible and affordable.',
    schemaType: 'Organization',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ],
    includeInSitemap: true,
    priority: '0.7',
  },
  {
    path: '/contact',
    title: 'Contact AI Services Near Me | 215-801-4924',
    description:
      'Contact AI Services Near Me (IC Solutions Inc.) at 215-801-4924 or send a message to discuss AI automation, follow-up agents, or AI video marketing nationwide.',
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
    includeInSitemap: true,
    priority: '0.8',
  },
  {
    path: '/book-consultation',
    title: 'Book a Free AI Consultation | AI Services Near Me',
    description:
      'Schedule your free, no-obligation AI consultation with AI Services Near Me to identify practical ways to automate follow-up, acquire customers, and streamline operations.',
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Book a Free AI Consultation', path: '/book-consultation' },
    ],
    includeInSitemap: true,
    priority: '0.9',
  },
  {
    path: '/ai-automation-pennsylvania',
    title: 'AI Automation Pennsylvania & Greater Philadelphia | AI Services Near Me',
    description:
      'Headquartered in Phoenixville, PA, AI Services Near Me delivers practical AI automation, customer follow-up, and AI video marketing across Pennsylvania, Philadelphia, and nationwide.',
    schemaType: 'Service',
    serviceName: 'AI Automation Services in Pennsylvania & Philadelphia',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'AI Automation Pennsylvania', path: '/ai-automation-pennsylvania' },
    ],
    includeInSitemap: true,
    priority: '0.8',
  },
  {
    path: '/ai-services-phoenixville',
    title: 'AI Services Phoenixville & Chester County, PA | AI Services Near Me',
    description:
      'Local headquarters in Phoenixville, PA providing done-for-you AI customer acquisition, Automotive AI BDC, and AI video generation for Chester County, Philadelphia, and US businesses.',
    schemaType: 'Service',
    serviceName: 'AI Services in Phoenixville, Pennsylvania',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'AI Services Phoenixville', path: '/ai-services-phoenixville' },
    ],
    includeInSitemap: true,
    priority: '0.8',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy (Draft) | AI Services Near Me',
    description: 'Privacy Policy draft for AI Services Near Me, a division of IC Solutions Inc.',
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
    ],
    includeInSitemap: true,
    priority: '0.3',
  },
  {
    path: '/terms-and-conditions',
    title: 'Terms and Conditions (Draft) | AI Services Near Me',
    description: 'Terms and Conditions draft for AI Services Near Me, a division of IC Solutions Inc.',
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Terms and Conditions', path: '/terms-and-conditions' },
    ],
    includeInSitemap: true,
    priority: '0.3',
  },
  {
    path: '/accessibility',
    title: 'Accessibility Statement (Draft) | AI Services Near Me',
    description: 'Accessibility commitment and assistance contact for AI Services Near Me.',
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Accessibility Statement', path: '/accessibility' },
    ],
    includeInSitemap: true,
    priority: '0.3',
  },
  {
    path: '/communication-preferences',
    title: 'Communication Preferences & Consent Standards | AI Services Near Me',
    description: 'Learn how AI Services Near Me separates service inquiry responses from optional promotional consent and how to update your preferences.',
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Communication Preferences', path: '/communication-preferences' },
    ],
    includeInSitemap: true,
    priority: '0.3',
  },
  {
    path: '/admin',
    title: 'Administrator Portal | AI Services Near Me',
    description: 'Restricted administrator dashboard for AI Services Near Me.',
    robots: 'noindex, nofollow',
    schemaType: 'WebPage',
    breadcrumbs: [{ name: 'Admin', path: '/admin' }],
    includeInSitemap: false,
  },
];

const SERVICE_SEO_ROUTES: SeoRouteMeta[] = SERVICES_CATALOG.map((service) => ({
  path: `/${service.slug}`,
  title: service.seoTitle,
  description: service.metaDescription,
  schemaType: 'Service',
  serviceName: service.navTitle,
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI Services', path: '/ai-services' },
    { name: service.navTitle, path: `/${service.slug}` },
  ],
  includeInSitemap: true,
  priority: '0.85',
}));

const INDUSTRY_SEO_ROUTES: SeoRouteMeta[] = INDUSTRIES_CATALOG.map((industry) => ({
  path: `/industries/${industry.slug}`,
  title: industry.seoTitle,
  description: industry.metaDescription,
  schemaType: 'Service',
  serviceName: `AI Services for ${industry.name}`,
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Industries', path: '/industries' },
    { name: industry.name, path: `/industries/${industry.slug}` },
  ],
  includeInSitemap: true,
  priority: '0.75',
}));

const ARTICLE_SEO_ROUTES: SeoRouteMeta[] = INITIAL_ARTICLES.map((article) => ({
  path: `/resources/${article.slug}`,
  title: `${article.title} | AI Services Near Me`,
  description: article.excerpt,
  schemaType: 'Article',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Resources', path: '/resources' },
    { name: article.title, path: `/resources/${article.slug}` },
  ],
  includeInSitemap: true,
  priority: '0.7',
}));

export const ALL_SEO_ROUTES: SeoRouteMeta[] = [
  ...STATIC_SEO_ROUTES,
  ...SERVICE_SEO_ROUTES,
  ...INDUSTRY_SEO_ROUTES,
  ...ARTICLE_SEO_ROUTES,
];

export function resolveSeoRoute(pathname: string): SeoRouteMeta {
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const exact = ALL_SEO_ROUTES.find((r) => r.path === normalized);
  if (exact) return exact;
  if (normalized.startsWith('/admin')) {
    return STATIC_SEO_ROUTES.find((r) => r.path === '/admin')!;
  }
  return STATIC_SEO_ROUTES[0];
}

export function buildStructuredDataJson(meta: SeoRouteMeta, baseUrl: string): Record<string, unknown>[] {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const fullUrl = `${cleanBase}${meta.path === '/' ? '' : meta.path}`;

  const orgSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'AI Services Near Me',
    legalName: 'IC Solutions Inc.',
    url: cleanBase,
    telephone: '+1-215-801-4924',
    slogan: 'Artificial Intelligence. Real Business Solutions.',
    areaServed: {
      '@type': 'Country',
      name: 'United States',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Phoenixville',
      addressRegion: 'PA',
      addressCountry: 'US',
    },
  };

  const breadcrumbSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: meta.breadcrumbs.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: crumb.name,
      item: `${cleanBase}${crumb.path === '/' ? '' : crumb.path}`,
    })),
  };

  const schemas: Record<string, unknown>[] = [orgSchema, breadcrumbSchema];

  if (meta.schemaType === 'Service' && meta.serviceName) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: meta.serviceName,
      description: meta.description,
      url: fullUrl,
      provider: {
        '@type': 'Organization',
        name: 'AI Services Near Me',
        telephone: '+1-215-801-4924',
      },
      areaServed: {
        '@type': 'Country',
        name: 'United States',
      },
    });
  } else if (meta.schemaType === 'Article') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: meta.title.replace(' | AI Services Near Me', ''),
      description: meta.description,
      mainEntityOfPage: fullUrl,
      publisher: {
        '@type': 'Organization',
        name: 'AI Services Near Me',
      },
    });
  }

  return schemas;
}
