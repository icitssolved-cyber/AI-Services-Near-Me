export interface MarketplaceProductItem {
  id: string;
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

export const PRODUCT_CATEGORIES = [
  'All Categories',
  'AI Agents',
  'Business Automation',
  'AI Marketing Tools',
  'Digital Templates',
  'AI Prompt Packages',
  'AI Training Courses',
  'Software Subscriptions',
  'Industry-Specific AI Solutions',
] as const;

export const INITIAL_MARKETPLACE_PRODUCTS: MarketplaceProductItem[] = [
  {
    id: 'ai-followup-agent-managed',
    name: 'AI Customer Acquisition & Follow-Up Agent',
    category: 'AI Agents',
    description:
      'Done-for-you lead qualification, hot/warm/cold prioritization, and personalized customer follow-up workflows with human approval controls.',
    features: [
      'Inquiry analysis & priority classification',
      'Personalized email & SMS draft generation',
      'Daily sales opportunity reports',
      'Human approval workflow before outreach',
    ],
    priceDisplay: 'Custom Quote',
    subscriptionFrequency: 'monthly',
    imageUrl: '',
    demoVideoUrl: '',
    availabilityStatus: 'consultation_available',
    checkoutEnabled: false,
  },
  {
    id: 'automotive-ai-bdc-suite',
    name: 'Automotive AI BDC Solution',
    category: 'Industry-Specific AI Solutions',
    description:
      'Specialized dealership lead reactivation and BDC support covering missed calls, unanswered texts, and 30- to 180-day shopper outreach.',
    features: [
      'Hot, warm, and cold showroom lead scoring',
      '30-, 60-, 90-, and 180-day reactivation workflows',
      'Salesperson approval controls',
      'Daily dealership opportunity digests',
    ],
    priceDisplay: 'Custom Quote',
    subscriptionFrequency: 'monthly',
    imageUrl: '',
    demoVideoUrl: '',
    availabilityStatus: 'consultation_available',
    checkoutEnabled: false,
  },
  {
    id: 'ai-video-marketing-pack',
    name: 'AI Business Video Production Package',
    category: 'AI Marketing Tools',
    description:
      'Custom business commercials, AI spokesperson clips, product demonstrations, and vertical social media videos produced to your brand brief.',
    features: [
      'Scriptwriting & storyboard approval',
      'YouTube Shorts, Reels, Facebook & TikTok formatting',
      'AI spokesperson or animated visual styles',
      'Human editorial review prior to delivery',
    ],
    priceDisplay: 'Custom Quote',
    subscriptionFrequency: 'one_time',
    imageUrl: '',
    demoVideoUrl: '',
    availabilityStatus: 'consultation_available',
    checkoutEnabled: false,
  },
  {
    id: 'small-business-automation-blueprint',
    name: 'Small Business Workflow Automation Templates',
    category: 'Digital Templates',
    description:
      'Structured intake forms, follow-up cadence blueprints, and human-oversight checklists built for service businesses adopting AI responsibly.',
    features: [
      'Lead qualification rubric templates',
      'Consent-compliant follow-up scripts',
      'Internal handoff SOP checklists',
      'Customizable for local service teams',
    ],
    priceDisplay: 'Pricing Announced at Launch',
    subscriptionFrequency: 'one_time',
    imageUrl: '',
    demoVideoUrl: '',
    availabilityStatus: 'waitlist',
    checkoutEnabled: false,
  },
  {
    id: 'smb-ai-prompt-library',
    name: 'Practical Business AI Prompt Package',
    category: 'AI Prompt Packages',
    description:
      'Curated, business-tested prompt frameworks for customer communication, marketing outlines, estimate follow-ups, and operational summaries.',
    features: [
      'Organized by sales, marketing, and operations',
      'Plain-English instructions with zero jargon',
      'Guardrail prompts to preserve brand accuracy',
      'Quarterly updates planned after release',
    ],
    priceDisplay: 'Pricing Announced at Launch',
    subscriptionFrequency: 'one_time',
    imageUrl: '',
    demoVideoUrl: '',
    availabilityStatus: 'waitlist',
    checkoutEnabled: false,
  },
  {
    id: 'ai-for-business-owners-course',
    name: 'Practical AI for Everyday Business Owners',
    category: 'AI Training Courses',
    description:
      'Self-paced video training designed specifically for non-technical business owners and managers evaluating practical AI adoption.',
    features: [
      'Short, jargon-free video modules',
      'Real small-business workflow walkthroughs',
      'Privacy, consent, and cost-control best practices',
      'Downloadable readiness worksheets',
    ],
    priceDisplay: 'Coming Soon',
    subscriptionFrequency: 'one_time',
    imageUrl: '',
    demoVideoUrl: '',
    availabilityStatus: 'coming_soon',
    checkoutEnabled: false,
  },
  {
    id: 'missed-call-automation-kit',
    name: 'Automated Missed-Call & Inquiry Capture Suite',
    category: 'Business Automation',
    description:
      'Connected inquiry intake and missed-call follow-up workspace designed to keep local service companies responsive during busy workdays.',
    features: [
      'Structured web & missed-call intake logs',
      'Consent-first callback confirmations',
      'Configurable notification routing',
      'Expandable CRM webhook architecture',
    ],
    priceDisplay: 'Pricing Announced at Launch',
    subscriptionFrequency: 'monthly',
    imageUrl: '',
    demoVideoUrl: '',
    availabilityStatus: 'waitlist',
    checkoutEnabled: false,
  },
  {
    id: 'ai-opportunity-portal-subscription',
    name: 'AI Opportunity & Reporting Portal',
    category: 'Software Subscriptions',
    description:
      'Upcoming recurring client workspace for viewing daily AI lead classifications, approving outreach drafts, and tracking follow-up pipelines.',
    features: [
      'Client-facing approval queue',
      'Hot, warm, and cold lead visibility',
      'Appointment confirmation tracking',
      'CSV reporting and integration hooks',
    ],
    priceDisplay: 'Coming Soon',
    subscriptionFrequency: 'monthly',
    imageUrl: '',
    demoVideoUrl: '',
    availabilityStatus: 'coming_soon',
    checkoutEnabled: false,
  },
];

export interface PricingTierConfig {
  id: 'starter' | 'growth' | 'enterprise';
  name: string;
  audience: string;
  summary: string;
  setupFee: string;
  monthlyFee: string;
  oneTimePackage: string;
  usageLimits: string;
  subscriptionTerms: string;
  includedFeatures: string[];
  optionalAddOns: string[];
  ctaLabel: string;
}

export interface PricingConfigPayload {
  showConfiguredPrices: boolean;
  pricingNote: string;
  tiers: PricingTierConfig[];
}

export const DEFAULT_PRICING_CONFIG: PricingConfigPayload = {
  showConfiguredPrices: false,
  pricingNote:
    'Final pricing is tailored to your selected services, existing software integrations, and business volume. Request a quote or schedule a free consultation to receive a clear, itemized proposal.',
  tiers: [
    {
      id: 'starter',
      name: 'AI Starter Solutions',
      audience: 'For solo operators and small teams beginning with one focused AI workflow',
      summary:
        'A practical entry point to automate a single high-impact process or launch your initial AI marketing video assets without disrupting daily operations.',
      setupFee: '',
      monthlyFee: '',
      oneTimePackage: '',
      usageLimits: 'Scoped during consultation based on monthly inquiry or video volume',
      subscriptionTerms: 'Flexible project or month-to-month support terms confirmed in your proposal',
      includedFeatures: [
        'Initial workflow assessment and AI implementation plan',
        'One core AI workflow (lead capture/follow-up OR starter video project)',
        'Human approval controls and clear brand-voice configuration',
        'Consent-aware intake and notification setup',
        'Onboarding walkthrough with zero technical knowledge required',
      ],
      optionalAddOns: [
        'Additional short-form social video clips',
        'Extended 30- to 90-day lead reactivation campaign',
        'Calendar booking tool integration',
      ],
      ctaLabel: 'Request a Quote',
    },
    {
      id: 'growth',
      name: 'AI Business Growth Solutions',
      audience: 'For growing businesses automating customer acquisition, follow-up, and video marketing together',
      summary:
        'A coordinated multi-channel AI program combining lead qualification, multi-step follow-up, daily opportunity reporting, and recurring video marketing support.',
      setupFee: '',
      monthlyFee: '',
      oneTimePackage: '',
      usageLimits: 'Configured around team seats, connected channels, and monthly content deliverables',
      subscriptionTerms: 'Clear monthly service structure reviewed and approved prior to launch',
      includedFeatures: [
        'AI Customer Acquisition & Follow-Up Agent configuration',
        'Hot, warm, and cold lead classification and daily opportunity reports',
        'CRM or calendar integration setup (subject to platform authorization)',
        'Recurring AI marketing video production options',
        'Dedicated ongoing optimization, monitoring, and support',
      ],
      optionalAddOns: [
        'Automotive AI BDC dealership module',
        'Multi-location intake routing',
        'Custom educational or spokesperson video series',
      ],
      ctaLabel: 'Schedule a Consultation',
    },
    {
      id: 'enterprise',
      name: 'Custom AI Enterprise Solutions',
      audience: 'For dealerships, multi-location companies, and organizations with specialized integration requirements',
      summary:
        'Bespoke AI architecture, custom operational agents, multi-team approval governance, and tailored integrations built around your existing systems.',
      setupFee: '',
      monthlyFee: '',
      oneTimePackage: '',
      usageLimits: 'Custom capacity, dedicated integration planning, and priority advisory support',
      subscriptionTerms: 'Custom statement of work and service-level agreement',
      includedFeatures: [
        'Full operational AI strategy and multi-department workflow architecture',
        'Custom AI agents with strict policy and compliance guardrails',
        'Authorized CRM, telephony, and calendar integration engineering',
        'Custom reporting dashboards and executive opportunity summaries',
        'Ongoing advisory, team training, and priority engineering support',
      ],
      optionalAddOns: [
        'Dedicated video production retainer across locations',
        'Custom employee AI training workshops',
        'Bespoke internal automation tooling',
      ],
      ctaLabel: 'Schedule a Consultation',
    },
  ],
};

export interface PublicContactConfig {
  phone: string;
  serviceArea: string;
  headquarters: string;
  parentCompany: string;
  businessEmail: string;
  streetAddress: string;
  businessHours: string;
  linkedinUrl: string;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
}

export const DEFAULT_CONTACT_CONFIG: PublicContactConfig = {
  phone: '215-801-4924',
  serviceArea: 'Serving businesses nationwide across the United States',
  headquarters: 'Phoenixville, Pennsylvania',
  parentCompany: 'IC Solutions Inc.',
  businessEmail: '',
  streetAddress: '',
  businessHours: '',
  linkedinUrl: '',
  facebookUrl: '',
  instagramUrl: '',
  youtubeUrl: '',
};

export interface LegalDocumentDraft {
  title: string;
  status: 'draft_pending_review' | 'published';
  lastUpdated: string;
  body: string;
}

export interface LegalDocsConfig {
  privacyPolicy: LegalDocumentDraft;
  termsConditions: LegalDocumentDraft;
  accessibility: LegalDocumentDraft;
  communicationPreferences: LegalDocumentDraft;
}

export const DEFAULT_LEGAL_DOCS: LegalDocsConfig = {
  privacyPolicy: {
    title: 'Privacy Policy',
    status: 'draft_pending_review',
    lastUpdated: '2026-11-30',
    body: `DRAFT NOTICE: This document is an editable template draft prepared for AI Services Near Me (a division of IC Solutions Inc.) and requires business owner and legal counsel review before final publication.

## 1. Information We Collect
When you submit a consultation request, video project inquiry, waitlist signup, or contact form on AIServicesNearMe.com, we collect only the business contact and project details you voluntarily provide—such as your name, company name, telephone number, email address, website, industry, service interests, and communication consent preferences.

We do NOT request or collect Social Security numbers, driver's license numbers, credit applications, or sensitive consumer financing records through this website.

## 2. How We Use Information
We use submitted information strictly to:
- Respond to your consultation, service, or video project inquiry
- Coordinate requested appointments (which remain pending until confirmed)
- Maintain records of your stated service-inquiry and optional promotional consent preferences
- Improve website usability and service offerings

## 3. Data Security & Access Controls
Submitted leads are stored in a secured cloud database with strict role-based administrator access controls. Public visitors cannot access other users' submissions.

## 4. Your Privacy Choices & Deletion Requests
You may request access to, correction of, or deletion of your submitted contact information at any time by calling 215-801-4924 or submitting a request via our Communication Preferences page.`,
  },
  termsConditions: {
    title: 'Terms and Conditions',
    status: 'draft_pending_review',
    lastUpdated: '2026-11-30',
    body: `DRAFT NOTICE: This document is an editable template draft prepared for AI Services Near Me (a division of IC Solutions Inc.) and requires business owner and legal counsel review before final publication.

## 1. Scope of Website Information
Content on AIServicesNearMe.com—including service descriptions, educational articles, rules-based business assessments, and clearly labeled interactive simulations—is provided for informational purposes only.

## 2. No Unverified Guarantees or Automated Binding Quotes
Preliminary assessment recommendations and interactive simulations do not constitute binding proposals, financial savings guarantees, or revenue projections. Final service scope, deliverables, and pricing are established only in a written proposal approved by both parties.

## 3. Third-Party Platform Integrations
References to third-party software, messaging platforms, CRMs, or automotive portals describe potential integration use cases only. Integrations depend on platform permissions, customer consent, client authorization, and technical feasibility. AI Services Near Me does not claim official partnerships or unrestricted third-party platform access unless explicitly documented in writing.

## 4. Appointment Requests
Consultation dates and times submitted on this website are requests and remain pending until confirmed by our team or through a verified calendar integration.`,
  },
  accessibility: {
    title: 'Accessibility Statement',
    status: 'draft_pending_review',
    lastUpdated: '2026-11-30',
    body: `DRAFT NOTICE: This document is an editable template draft prepared for AI Services Near Me (a division of IC Solutions Inc.) and requires business owner review before final publication.

## Our Commitment to Accessibility
AI Services Near Me is committed to providing a website that is accessible, clear, and usable for all business owners and visitors, including individuals using assistive technologies.

## Accessibility Practices Implemented
- Semantic HTML landmarks, logical heading hierarchy, and descriptive link labels
- Keyboard-accessible navigation, forms, and interactive controls with visible focus states
- High-contrast typography aligned with WCAG AA legibility standards
- Support for reduced-motion preferences across animations and interactive illustrations
- Descriptive alternative text for meaningful images and clear form error messages

## Assistance & Feedback
If you encounter any difficulty accessing information or submitting a form on AIServicesNearMe.com, please call us directly at 215-801-4924 and our team will gladly assist you.`,
  },
  communicationPreferences: {
    title: 'Communication Preferences & Consent Standards',
    status: 'draft_pending_review',
    lastUpdated: '2026-11-30',
    body: `DRAFT NOTICE: This document is an editable template draft prepared for AI Services Near Me (a division of IC Solutions Inc.) and requires business owner review before final publication.

## Separate Service Inquiry vs. Marketing Consent
AI Services Near Me separates permission to respond to your direct service inquiry from permission to send promotional marketing messages:
- **Service Inquiry Consent**: Required when submitting a consultation, contact, or project request so our team can respond to your specific request.
- **Optional Promotional Communications**: Always optional and unchecked by default. You do not need to opt in to promotional calls or text messages to request a consultation or receive a quote.

## How to Update Preferences or Opt Out
You may opt out of promotional communications or update your preferred contact method at any time by:
- Calling us at 215-801-4924
- Replying STOP to any promotional SMS message (if SMS messaging is later enabled)
- Submitting an update note through our Contact page`,
  },
};
