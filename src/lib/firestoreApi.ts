import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import {
  generateLeadCode,
  sanitizeSafeUrl,
  sanitizeText,
  type LeadInput,
  type VideoRequestInput,
  type WaitlistInput,
} from '../utils/validation';
import type { StoredLead } from '../utils/adminMetrics';

export interface SubmissionConfirmation {
  id: string;
  code: string;
  submittedAtIso: string;
  appointmentStatus?: 'none' | 'pending';
  marketingConsent: boolean;
}

export interface StoredVideoRequest {
  id: string;
  requestCode: string;
  customerName: string;
  businessName: string;
  email: string;
  phone: string;
  website: string;
  videoType: string;
  videoDuration: string;
  targetAudience: string;
  preferredPlatform: string;
  projectDescription: string;
  desiredCompletionDate: string;
  referenceMaterial: string;
  serviceInquiryConsent: boolean;
  marketingConsent: boolean;
  status: 'new' | 'reviewing' | 'quoted' | 'in_production' | 'completed' | 'archived';
  internalNotes: string;
  createdAtIso?: string;
}

export interface StoredWaitlistEntry {
  id: string;
  productId: string;
  productName: string;
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  notes: string;
  serviceInquiryConsent: boolean;
  marketingConsent: boolean;
  createdAtIso?: string;
}

export interface StoredPortfolioVideo {
  id: string;
  title: string;
  category: string;
  description: string;
  embedUrl: string;
  thumbnailUrl: string;
  duration: string;
  published: boolean;
}

export interface StoredTestimonial {
  id: string;
  authorName: string;
  role: string;
  companyName: string;
  quote: string;
  serviceUsed: string;
  verified: boolean;
}

export interface AdminIntegrationConfig {
  id: string;
  integrationKey: 'calendar_booking' | 'crm_sync' | 'email_notifications' | 'payments_config';
  enabled: boolean;
  provider: string;
  endpointOrUrl: string;
  notes: string;
}

async function verifySubmissionGuard(websiteHoneypot: string, formDurationMs: number): Promise<void> {
  const response = await fetch('/api/public/submission-guard', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ websiteHoneypot, formDurationMs }),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(
      typeof data.reason === 'string'
        ? data.reason
        : 'Unable to verify submission right now. Please try again shortly.'
    );
  }
}

async function notifyAdminOptional(
  eventType: string,
  referenceCode: string,
  summary: string
): Promise<void> {
  try {
    await fetch('/api/public/notify-admin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ eventType, referenceCode, summary }),
    });
  } catch {
    // Notification integration is optional and non-blocking
  }
}

export async function submitPublicLead(
  input: LeadInput,
  spamMeta: { websiteHoneypot: string; formDurationMs: number }
): Promise<SubmissionConfirmation> {
  await verifySubmissionGuard(spamMeta.websiteHoneypot, spamMeta.formDurationMs);

  const leadCode = generateLeadCode('LEAD');
  const docId = `${leadCode.toLowerCase()}_${Date.now()}`;
  const submittedAtIso = new Date().toISOString();
  const hasPreferredAppointment = Boolean(input.preferredDate.trim() || input.preferredTime.trim());
  const appointmentStatus: 'none' | 'pending' =
    input.leadType === 'consultation' || hasPreferredAppointment ? 'pending' : 'none';

  const payload = {
    leadCode,
    leadType: input.leadType,
    firstName: sanitizeText(input.firstName, 80),
    lastName: sanitizeText(input.lastName, 80),
    companyName: sanitizeText(input.companyName, 140),
    phone: sanitizeText(input.phone, 30),
    email: sanitizeText(input.email, 160),
    website: sanitizeSafeUrl(input.website).slice(0, 240),
    industry: sanitizeText(input.industry, 100),
    interestedServices: input.interestedServices
      .slice(0, 15)
      .map((s) => sanitizeText(s, 120)),
    primaryChallenge: sanitizeText(input.primaryChallenge, 1000),
    preferredContactMethod: input.preferredContactMethod,
    preferredDate: sanitizeText(input.preferredDate, 32),
    preferredTime: sanitizeText(input.preferredTime, 32),
    additionalInfo: sanitizeText(input.additionalInfo, 2000),
    serviceInquiryConsent: true,
    marketingConsent: Boolean(input.marketingConsent),
    consentTimestamp: submittedAtIso,
    sourcePage: sanitizeText(input.sourcePage || '/', 160),
    status: 'new',
    temperature: 'unclassified',
    appointmentStatus,
    followUpDate: '',
    internalNotes: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'leads', docId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `leads/${docId}`);
  }

  void notifyAdminOptional(
    input.leadType,
    leadCode,
    `${payload.firstName} ${payload.lastName} (${payload.companyName || payload.industry})`
  );

  return {
    id: docId,
    code: leadCode,
    submittedAtIso,
    appointmentStatus,
    marketingConsent: payload.marketingConsent,
  };
}

export async function submitPublicVideoRequest(
  input: VideoRequestInput,
  spamMeta: { websiteHoneypot: string; formDurationMs: number }
): Promise<SubmissionConfirmation> {
  await verifySubmissionGuard(spamMeta.websiteHoneypot, spamMeta.formDurationMs);

  const requestCode = generateLeadCode('VID');
  const docId = `${requestCode.toLowerCase()}_${Date.now()}`;
  const submittedAtIso = new Date().toISOString();

  const payload = {
    requestCode,
    customerName: sanitizeText(input.customerName, 120),
    businessName: sanitizeText(input.businessName, 140),
    email: sanitizeText(input.email, 160),
    phone: sanitizeText(input.phone, 30),
    website: sanitizeSafeUrl(input.website).slice(0, 240),
    videoType: sanitizeText(input.videoType, 100),
    videoDuration: sanitizeText(input.videoDuration, 60),
    targetAudience: sanitizeText(input.targetAudience, 300),
    preferredPlatform: sanitizeText(input.preferredPlatform, 100),
    projectDescription: sanitizeText(input.projectDescription, 3000),
    desiredCompletionDate: sanitizeText(input.desiredCompletionDate, 32),
    referenceMaterial: sanitizeText(input.referenceMaterial, 500),
    serviceInquiryConsent: true,
    marketingConsent: Boolean(input.marketingConsent),
    status: 'new',
    internalNotes: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'videoRequests', docId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `videoRequests/${docId}`);
  }

  void notifyAdminOptional(
    'video_project_request',
    requestCode,
    `${payload.businessName} — ${payload.videoType}`
  );

  return {
    id: docId,
    code: requestCode,
    submittedAtIso,
    marketingConsent: payload.marketingConsent,
  };
}

export async function submitPublicWaitlistEntry(
  input: WaitlistInput,
  spamMeta: { websiteHoneypot: string; formDurationMs: number }
): Promise<SubmissionConfirmation> {
  await verifySubmissionGuard(spamMeta.websiteHoneypot, spamMeta.formDurationMs);

  const code = `WAIT-${Date.now().toString(36).toUpperCase()}`;
  const docId = `wait_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const submittedAtIso = new Date().toISOString();

  const payload = {
    productId: sanitizeText(input.productId, 100),
    productName: sanitizeText(input.productName, 160),
    fullName: sanitizeText(input.fullName, 120),
    companyName: sanitizeText(input.companyName, 140),
    email: sanitizeText(input.email, 160),
    phone: sanitizeText(input.phone, 30),
    notes: sanitizeText(input.notes, 1000),
    serviceInquiryConsent: true,
    marketingConsent: Boolean(input.marketingConsent),
    createdAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'waitlistEntries', docId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `waitlistEntries/${docId}`);
  }

  return {
    id: docId,
    code,
    submittedAtIso,
    marketingConsent: payload.marketingConsent,
  };
}

// Admin-only data fetch & mutation helpers
export async function fetchAllLeadsAdmin(): Promise<StoredLead[]> {
  try {
    const snap = await getDocs(query(collection(db, 'leads'), orderBy('createdAt', 'desc')));
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        leadCode: data.leadCode || d.id,
        leadType: data.leadType || 'consultation',
        firstName: data.firstName || '',
        lastName: data.lastName || '',
        companyName: data.companyName || '',
        phone: data.phone || '',
        email: data.email || '',
        website: data.website || '',
        industry: data.industry || '',
        interestedServices: Array.isArray(data.interestedServices) ? data.interestedServices : [],
        primaryChallenge: data.primaryChallenge || '',
        preferredContactMethod: data.preferredContactMethod || 'either',
        preferredDate: data.preferredDate || '',
        preferredTime: data.preferredTime || '',
        additionalInfo: data.additionalInfo || '',
        serviceInquiryConsent: Boolean(data.serviceInquiryConsent),
        marketingConsent: Boolean(data.marketingConsent),
        consentTimestamp: data.consentTimestamp || '',
        sourcePage: data.sourcePage || '/',
        status: data.status || 'new',
        temperature: data.temperature || 'unclassified',
        appointmentStatus: data.appointmentStatus || 'none',
        followUpDate: data.followUpDate || '',
        internalNotes: data.internalNotes || '',
        createdAtIso: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : data.consentTimestamp,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'leads');
  }
}

export async function updateLeadAdmin(
  leadId: string,
  updates: Partial<
    Pick<
      StoredLead,
      'status' | 'temperature' | 'appointmentStatus' | 'followUpDate' | 'internalNotes'
    >
  >
): Promise<void> {
  try {
    await updateDoc(doc(db, 'leads', leadId), {
      ...updates,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `leads/${leadId}`);
  }
}

export async function deleteLeadAdmin(leadId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'leads', leadId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `leads/${leadId}`);
  }
}

export async function fetchVideoRequestsAdmin(): Promise<StoredVideoRequest[]> {
  try {
    const snap = await getDocs(query(collection(db, 'videoRequests'), orderBy('createdAt', 'desc')));
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        requestCode: data.requestCode || d.id,
        customerName: data.customerName || '',
        businessName: data.businessName || '',
        email: data.email || '',
        phone: data.phone || '',
        website: data.website || '',
        videoType: data.videoType || '',
        videoDuration: data.videoDuration || '',
        targetAudience: data.targetAudience || '',
        preferredPlatform: data.preferredPlatform || '',
        projectDescription: data.projectDescription || '',
        desiredCompletionDate: data.desiredCompletionDate || '',
        referenceMaterial: data.referenceMaterial || '',
        serviceInquiryConsent: Boolean(data.serviceInquiryConsent),
        marketingConsent: Boolean(data.marketingConsent),
        status: data.status || 'new',
        internalNotes: data.internalNotes || '',
        createdAtIso: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : undefined,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'videoRequests');
  }
}

export async function updateVideoRequestAdmin(
  requestId: string,
  updates: { status?: StoredVideoRequest['status']; internalNotes?: string }
): Promise<void> {
  try {
    await updateDoc(doc(db, 'videoRequests', requestId), {
      ...updates,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `videoRequests/${requestId}`);
  }
}

export async function deleteVideoRequestAdmin(requestId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'videoRequests', requestId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `videoRequests/${requestId}`);
  }
}

export async function fetchWaitlistAdmin(): Promise<StoredWaitlistEntry[]> {
  try {
    const snap = await getDocs(query(collection(db, 'waitlistEntries'), orderBy('createdAt', 'desc')));
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        productId: data.productId || '',
        productName: data.productName || '',
        fullName: data.fullName || '',
        companyName: data.companyName || '',
        email: data.email || '',
        phone: data.phone || '',
        notes: data.notes || '',
        serviceInquiryConsent: Boolean(data.serviceInquiryConsent),
        marketingConsent: Boolean(data.marketingConsent),
        createdAtIso: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : undefined,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'waitlistEntries');
  }
}

export async function deleteWaitlistEntryAdmin(entryId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'waitlistEntries', entryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `waitlistEntries/${entryId}`);
  }
}

export async function savePublicContentSection(
  sectionKey: 'contact_info' | 'pricing_config' | 'legal_docs' | 'analytics_public',
  payload: Record<string, unknown>
): Promise<void> {
  try {
    await setDoc(doc(db, 'publicContent', sectionKey), {
      sectionKey,
      payload,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `publicContent/${sectionKey}`);
  }
}

export async function saveManagedServiceAdmin(
  docId: string,
  data: {
    slug: string;
    title: string;
    availability: 'available_now' | 'under_development' | 'consultation_only';
    shortDescription: string;
    featured: boolean;
    sortOrder: number;
  }
): Promise<void> {
  try {
    await setDoc(doc(db, 'services', docId), {
      ...data,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `services/${docId}`);
  }
}

export async function saveMarketplaceProductAdmin(
  docId: string,
  data: {
    name: string;
    category: string;
    description: string;
    features: string[];
    priceDisplay: string;
    subscriptionFrequency: 'one_time' | 'monthly' | 'annual' | 'custom' | 'tbd';
    imageUrl: string;
    demoVideoUrl: string;
    availabilityStatus: 'coming_soon' | 'waitlist' | 'consultation_available' | 'available';
    checkoutEnabled: boolean;
  }
): Promise<void> {
  try {
    await setDoc(doc(db, 'products', docId), {
      ...data,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `products/${docId}`);
  }
}

export async function deleteMarketplaceProductAdmin(docId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'products', docId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `products/${docId}`);
  }
}

export async function savePortfolioVideoAdmin(
  docId: string,
  data: Omit<StoredPortfolioVideo, 'id'>,
  isNew: boolean
): Promise<void> {
  try {
    if (isNew) {
      await setDoc(doc(db, 'portfolioVideos', docId), {
        ...data,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'portfolioVideos', docId), {
        ...data,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `portfolioVideos/${docId}`);
  }
}

export async function deletePortfolioVideoAdmin(docId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'portfolioVideos', docId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `portfolioVideos/${docId}`);
  }
}

export async function saveBlogArticleAdmin(
  docId: string,
  data: {
    slug: string;
    title: string;
    category: string;
    excerpt: string;
    content: string;
    readTime: string;
    relatedServiceSlug: string;
    featured: boolean;
    published: boolean;
    publishedDate: string;
  }
): Promise<void> {
  try {
    await setDoc(doc(db, 'articles', docId), {
      ...data,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `articles/${docId}`);
  }
}

export async function deleteBlogArticleAdmin(docId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'articles', docId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `articles/${docId}`);
  }
}

export async function saveTestimonialAdmin(
  docId: string,
  data: Omit<StoredTestimonial, 'id'>,
  isNew: boolean
): Promise<void> {
  try {
    if (isNew) {
      await setDoc(doc(db, 'testimonials', docId), {
        ...data,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'testimonials', docId), {
        ...data,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `testimonials/${docId}`);
  }
}

export async function deleteTestimonialAdmin(docId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'testimonials', docId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `testimonials/${docId}`);
  }
}

export async function fetchAdminIntegrations(): Promise<AdminIntegrationConfig[]> {
  try {
    const snap = await getDocs(collection(db, 'adminIntegrations'));
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        integrationKey: data.integrationKey,
        enabled: Boolean(data.enabled),
        provider: data.provider || '',
        endpointOrUrl: data.endpointOrUrl || '',
        notes: data.notes || '',
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'adminIntegrations');
  }
}

export async function saveAdminIntegration(
  integrationKey: AdminIntegrationConfig['integrationKey'],
  data: { enabled: boolean; provider: string; endpointOrUrl: string; notes: string }
): Promise<void> {
  try {
    await setDoc(doc(db, 'adminIntegrations', integrationKey), {
      integrationKey,
      ...data,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `adminIntegrations/${integrationKey}`);
  }
}

export async function checkIsUserInAdminsCollection(uid: string): Promise<boolean> {
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function fetchPublicPublishedPortfolioVideos(): Promise<StoredPortfolioVideo[]> {
  try {
    const snap = await getDocs(
      query(collection(db, 'portfolioVideos'), where('published', '==', true))
    );
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        title: data.title || '',
        category: data.category || '',
        description: data.description || '',
        embedUrl: data.embedUrl || '',
        thumbnailUrl: data.thumbnailUrl || '',
        duration: data.duration || '',
        published: Boolean(data.published),
      };
    });
  } catch {
    return [];
  }
}

export async function fetchPublicVerifiedTestimonials(): Promise<StoredTestimonial[]> {
  try {
    const snap = await getDocs(
      query(collection(db, 'testimonials'), where('verified', '==', true))
    );
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        authorName: data.authorName || '',
        role: data.role || '',
        companyName: data.companyName || '',
        quote: data.quote || '',
        serviceUsed: data.serviceUsed || '',
        verified: Boolean(data.verified),
      };
    });
  } catch {
    return [];
  }
}
