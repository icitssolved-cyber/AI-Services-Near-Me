import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatCsvCell,
  generateLeadCode,
  isValidDocumentId,
  isValidSafeEmbedUrl,
  sanitizeSafeUrl,
  validateLeadPayload,
  validateVideoRequestPayload,
  validateWaitlistPayload,
} from './validation';
import { evaluateBusinessAssessment } from './assessmentRules';
import { computeLeadMetrics, exportLeadsToCsv, type StoredLead } from './adminMetrics';

test('validateLeadPayload rejects missing required fields and missing service consent', () => {
  const result = validateLeadPayload({
    leadType: 'consultation',
    firstName: '',
    lastName: 'Smith',
    companyName: 'Acme HVAC',
    phone: '123',
    email: 'not-an-email',
    website: 'javascript:alert(1)',
    industry: '',
    interestedServices: [],
    primaryChallenge: '',
    preferredContactMethod: 'email',
    preferredDate: '',
    preferredTime: '',
    additionalInfo: '',
    serviceInquiryConsent: false,
    marketingConsent: false,
    sourcePage: '/book-consultation',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.firstName);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.email);
  assert.ok(result.errors.website);
  assert.ok(result.errors.industry);
  assert.ok(result.errors.serviceInquiryConsent);
});

test('validateLeadPayload accepts valid consultation submission with marketingConsent false', () => {
  const result = validateLeadPayload({
    leadType: 'consultation',
    firstName: 'Jordan',
    lastName: 'Miller',
    companyName: 'Miller Roofing LLC',
    phone: '215-555-0192',
    email: 'jordan@millerroofing.example',
    website: 'https://millerroofing.example',
    industry: 'Roofing & Home Improvement',
    interestedServices: ['AI Customer Acquisition & Follow-Up Agent'],
    primaryChallenge: 'Missed calls while crews are on job sites.',
    preferredContactMethod: 'phone',
    preferredDate: '2026-12-10',
    preferredTime: '10:00 AM ET',
    additionalInfo: 'Interested in discussing missed-call follow-up.',
    serviceInquiryConsent: true,
    marketingConsent: false,
    sourcePage: '/book-consultation',
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('validateVideoRequestPayload enforces project description length and required fields', () => {
  const bad = validateVideoRequestPayload({
    customerName: 'Alex Rivera',
    businessName: 'Rivera Motors',
    email: 'alex@rivera.example',
    phone: '610-555-0148',
    website: '',
    videoType: 'Business Commercial',
    videoDuration: '30 seconds',
    targetAudience: 'Local car buyers',
    preferredPlatform: 'Instagram Reels',
    projectDescription: 'Too short',
    desiredCompletionDate: '',
    referenceMaterial: '',
    serviceInquiryConsent: true,
    marketingConsent: false,
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.projectDescription);

  const good = validateVideoRequestPayload({
    customerName: 'Alex Rivera',
    businessName: 'Rivera Motors',
    email: 'alex@rivera.example',
    phone: '610-555-0148',
    website: 'riveramotors.example',
    videoType: 'Business Commercial',
    videoDuration: '30 seconds',
    targetAudience: 'Local car buyers in Chester County',
    preferredPlatform: 'Instagram Reels',
    projectDescription: 'A 30-second commercial introducing our pre-owned inspection program.',
    desiredCompletionDate: '2026-12-20',
    referenceMaterial: 'Brand colors navy and white',
    serviceInquiryConsent: true,
    marketingConsent: false,
  });
  assert.equal(good.valid, true);
});

test('validateWaitlistPayload validates required product and email', () => {
  const res = validateWaitlistPayload({
    productId: 'prompt-pack-local-services',
    productName: 'Local Business AI Prompt Package',
    fullName: 'Taylor Brooks',
    companyName: 'Brooks Plumbing',
    email: 'taylor@brooksplumbing.example',
    phone: '',
    notes: 'Notify me when available.',
    serviceInquiryConsent: true,
    marketingConsent: false,
  });
  assert.equal(res.valid, true);
});

test('URL and ID sanitizers block XSS schemes, path traversal, and untrusted embeds', () => {
  assert.equal(sanitizeSafeUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeSafeUrl('data:text/html,<script>'), '');
  assert.equal(sanitizeSafeUrl('example.com/about'), 'https://example.com/about');
  assert.equal(isValidSafeEmbedUrl('https://www.youtube.com/embed/abc123'), true);
  assert.equal(isValidSafeEmbedUrl('https://evil.example/embed/abc'), false);
  assert.equal(isValidDocumentId('../../admins/evil'), false);
  assert.equal(isValidDocumentId('lead_123-ABC'), true);
  assert.match(generateLeadCode('LEAD'), /^LEAD-\d{6}-[A-Z0-9]{5}$/);
  assert.match(generateLeadCode('VID'), /^VID-\d{6}-[A-Z0-9]{5}$/);
});

test('evaluateBusinessAssessment recommends Automotive AI BDC and AI Video without fake ROI stats', () => {
  const rec = evaluateBusinessAssessment({
    industry: 'Automotive Dealership',
    employeeCount: '11–50',
    leadSource: 'Website & online listings',
    monthlyInquiries: '150+',
    currentFollowUp: 'Manual when time permits',
    tasksToAutomate: ['Lead follow-up & reactivation', 'Appointment scheduling'],
    interestedInVideo: 'yes',
    biggestChallenge: 'Unanswered internet leads and 60-day cold buyers.',
  });

  assert.ok(rec.recommendedServices.some((s) => s.slug === '/automotive-ai-bdc'));
  assert.ok(rec.recommendedServices.some((s) => s.slug === '/ai-video-generation'));
  assert.ok(rec.transparencyNote.includes('rules-based'));
  assert.equal(/\$\d+/.test(rec.summary), false);
});

test('computeLeadMetrics counts real stored leads accurately and CSV export neutralizes formulas', () => {
  const sampleLeads: StoredLead[] = [
    {
      id: '1',
      leadCode: 'LEAD-261130-AAAAA',
      leadType: 'consultation',
      firstName: '=CMD()',
      lastName: 'Tester',
      companyName: '+BadFormula',
      phone: '215-555-0100',
      email: 'a@example.com',
      website: '',
      industry: 'Retail',
      interestedServices: ['AI Video Generation'],
      primaryChallenge: 'Need video ads',
      preferredContactMethod: 'email',
      preferredDate: '2026-12-05',
      preferredTime: '2:00 PM',
      additionalInfo: '',
      serviceInquiryConsent: true,
      marketingConsent: false,
      consentTimestamp: '2026-11-30T12:00:00Z',
      sourcePage: '/book-consultation',
      status: 'new',
      temperature: 'hot',
      appointmentStatus: 'pending',
      followUpDate: '',
      internalNotes: '',
    },
    {
      id: '2',
      leadCode: 'LEAD-261130-BBBBB',
      leadType: 'consultation',
      firstName: 'Sam',
      lastName: 'Lee',
      companyName: 'Lee Auto',
      phone: '215-555-0101',
      email: 'sam@example.com',
      website: '',
      industry: 'Automotive Dealership',
      interestedServices: ['Automotive AI BDC'],
      primaryChallenge: 'Follow up',
      preferredContactMethod: 'phone',
      preferredDate: '2026-12-06',
      preferredTime: '11:00 AM',
      additionalInfo: '',
      serviceInquiryConsent: true,
      marketingConsent: true,
      consentTimestamp: '2026-11-30T13:00:00Z',
      sourcePage: '/automotive-ai-bdc',
      status: 'converted',
      temperature: 'warm',
      appointmentStatus: 'confirmed',
      followUpDate: '2026-12-07',
      internalNotes: 'Signed onboarding.',
    },
  ];

  const metrics = computeLeadMetrics(sampleLeads);
  assert.equal(metrics.totalLeads, 2);
  assert.equal(metrics.newLeads, 1);
  assert.equal(metrics.hotLeads, 1);
  assert.equal(metrics.warmLeads, 1);
  assert.equal(metrics.coldLeads, 0);
  assert.equal(metrics.pendingAppointments, 1);
  assert.equal(metrics.confirmedAppointments, 1);
  assert.equal(metrics.convertedCustomers, 1);

  assert.equal(formatCsvCell('=SUM(A1:A2)'), `"'=SUM(A1:A2)"`);
  const csv = exportLeadsToCsv(sampleLeads);
  assert.ok(csv.includes(`"'=CMD()"`));
  assert.ok(csv.includes(`"'+BadFormula"`));
});
