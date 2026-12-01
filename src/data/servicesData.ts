export type ServiceAvailability =
  | 'available_now'
  | 'under_development'
  | 'consultation_only';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceDetail {
  slug: string;
  navTitle: string;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  availability: ServiceAvailability;
  availabilityLabel: string;
  shortDescription: string;
  overview: string[];
  complianceNote?: string;
  problemsAddressed: string[];
  businessBenefits: string[];
  capabilities: string[];
  industryApplications: { industry: string; slug: string; useCase: string }[];
  implementationSteps: { step: string; detail: string }[];
  faqs: ServiceFaq[];
  relatedSlugs: string[];
}

export const AVAILABILITY_LABELS: Record<ServiceAvailability, string> = {
  available_now: 'Available Now',
  consultation_only: 'Available via Consultation',
  under_development: 'Under Development',
};

export const SERVICES_CATALOG: ServiceDetail[] = [
  {
    slug: 'ai-customer-acquisition',
    navTitle: 'AI Customer Acquisition',
    h1: 'AI Customer Acquisition Services for Growing Businesses',
    seoTitle: 'AI Customer Acquisition Services | AI Services Near Me',
    metaDescription:
      'Turn overlooked inquiries into qualified sales conversations with done-for-you AI customer acquisition systems built for small and medium-sized businesses.',
    availability: 'available_now',
    availabilityLabel: 'Available Now',
    shortDescription:
      'Turn overlooked leads into new sales opportunities with intelligent AI-powered customer acquisition, qualification, and follow-up systems.',
    overview: [
      'Most small and medium-sized businesses do not suffer from a total lack of interest—they lose opportunities between the moment a prospective customer calls, fills out a form, or sends a message and the moment a busy team member can respond.',
      'AI Services Near Me designs done-for-you AI Customer Acquisition systems that analyze incoming inquiries, prioritize active buyers, organize multi-step outreach, and route ready prospects to your team with clear human approval controls.',
    ],
    complianceNote:
      'Integrations, automated text messages, emails, and outbound telephone follow-up depend on platform permissions, documented customer consent, carrier compliance rules, and the capabilities of your existing CRM or phone systems.',
    problemsAddressed: [
      'Slow responses to website forms, local listings, and after-hours inquiries.',
      'Leads slipping through the cracks when staff are serving in-person customers or on job sites.',
      'Inconsistent qualification questions across different salespeople or office staff.',
      'Lack of visibility into which prospects are ready to book versus still researching.',
    ],
    businessBenefits: [
      'Faster, more structured initial outreach to new prospective customers.',
      'Clear daily sales opportunity reports prioritizing hot, warm, and cold prospects.',
      'Reduced repetitive manual sorting and message drafting for small teams.',
      'Human-in-the-loop approval options so your business retains full voice and brand control.',
    ],
    capabilities: [
      'Multi-channel inquiry intake analysis and lead qualification',
      'Hot, warm, and cold lead classification based on customer intent signals',
      'Personalized email and text message drafting and scheduled follow-up',
      'AI telephone follow-up options subject to consent and telephony configuration',
      'Recovery workflows for neglected and older customer inquiries',
      'Structured appointment booking requests and CRM synchronization',
      'Daily sales opportunity digest reports with human approval controls',
    ],
    industryApplications: [
      {
        industry: 'Automotive Dealerships',
        slug: '/industries/automotive-dealerships',
        useCase: 'Qualifying internet buyers, surfacing missed calls, and reactivating aged showroom leads.',
      },
      {
        industry: 'Roofing & Home Improvement',
        slug: '/industries/roofing-home-improvement',
        useCase: 'Responding promptly to estimate requests while crews and estimators are in the field.',
      },
      {
        industry: 'Real Estate Agents & Brokers',
        slug: '/industries/real-estate-agents-brokers',
        useCase: 'Sorting buyer and seller inquiries and maintaining structured check-ins without manual spreadsheets.',
      },
    ],
    implementationSteps: [
      {
        step: '01. Discovery & Channel Audit',
        detail: 'We review how inquiries currently arrive (forms, phone, email, CRM) and identify where opportunities stall.',
      },
      {
        step: '02. Workflow & Messaging Design',
        detail: 'We define lead classification criteria, brand tone, consent rules, and human approval checkpoints.',
      },
      {
        step: '03. Integration & Testing',
        detail: 'We configure authorized integrations, run end-to-end test scenarios, and verify reporting output with your team.',
      },
      {
        step: '04. Guided Launch & Refinement',
        detail: 'Your system goes live under your oversight with ongoing adjustments as customer questions evolve.',
      },
    ],
    faqs: [
      {
        question: 'Do we need technical staff to run an AI customer acquisition system?',
        answer: 'No. We design, configure, and support the workflow on a done-for-you basis so business owners and sales teams can review summaries and approve messages without coding.',
      },
      {
        question: 'Can we require human approval before messages go out to customers?',
        answer: 'Yes. Human approval controls are built into our approach so your team can review and approve drafts before sending whenever preferred.',
      },
      {
        question: 'Does this replace our existing CRM?',
        answer: 'Not necessarily. During consultation we evaluate whether to connect with your existing CRM via authorized integrations or provide a standalone reporting workflow.',
      },
    ],
    relatedSlugs: ['ai-customer-follow-up', 'ai-lead-generation', 'ai-crm-automation'],
  },
  {
    slug: 'ai-customer-follow-up',
    navTitle: 'AI Customer Follow-Up',
    h1: 'Automated AI Customer Follow-Up Systems',
    seoTitle: 'AI Customer Follow-Up Automation | AI Services Near Me',
    metaDescription:
      'Keep every customer inquiry active with personalized AI customer follow-up workflows across email, SMS, and phone—with clear consent and human oversight.',
    availability: 'available_now',
    availabilityLabel: 'Available Now',
    shortDescription:
      'Recover neglected inquiries and keep active buyers engaged with personalized, consent-compliant follow-up sequences.',
    overview: [
      'A large percentage of business sales happen after the second, third, or fourth conversation—yet most busy teams stop following up after one missed call or unanswered email.',
      'Our AI Customer Follow-Up service builds structured follow-up sequences that read prior conversation context, draft relevant next messages, and flag warm replies for immediate human attention.',
    ],
    complianceNote:
      'All SMS, email, and voice follow-up workflows operate strictly within customer opt-in consent, opt-out handling, and applicable platform rules.',
    problemsAddressed: [
      'Quotes and estimates sent to prospects that never receive a timely check-in.',
      'Unanswered text messages or voicemails buried inside busy shared inboxes.',
      'Generic blast templates that feel robotic and get ignored by local customers.',
      'Older 30-, 60-, 90-, and 180-day leads sitting untouched in your database.',
    ],
    businessBenefits: [
      'Consistent, polite persistence that respects customer communication preferences.',
      'Context-aware outreach referencing the customer’s original inquiry or requested service.',
      'Immediate alerts to your staff when a previously quiet prospect responds.',
      'Clear audit trail of follow-up timing, consent status, and human approvals.',
    ],
    capabilities: [
      'Context-aware email and SMS follow-up drafting',
      'Unanswered inquiry and missed-call detection',
      '30-, 60-, 90-, and 180-day database reactivation workflows',
      'Automatic pause and handoff when a customer replies or requests a human call',
      'Opt-out recognition and communication preference logging',
      'Daily follow-up summary reports for owners and managers',
    ],
    industryApplications: [
      {
        industry: 'General Contractors',
        slug: '/industries/general-contractors',
        useCase: 'Following up cleanly on remodeling bids and project estimates without evening paperwork.',
      },
      {
        industry: 'Appliance Sales & Repair',
        slug: '/industries/appliance-sales-repair',
        useCase: 'Checking in on part quotes, showroom inquiries, and seasonal service reminders.',
      },
      {
        industry: 'Automotive Sales Professionals',
        slug: '/industries/automotive-sales-professionals',
        useCase: 'Maintaining organized personal follow-up with past shoppers and showroom visits.',
      },
    ],
    implementationSteps: [
      {
        step: '01. Follow-Up Gap Review',
        detail: 'We inspect where prospects currently go silent—after initial inquiry, estimate delivery, or missed calls.',
      },
      {
        step: '02. Cadence & Voice Calibration',
        detail: 'We craft natural, non-pushy message templates aligned with how your business actually speaks to customers.',
      },
      {
        step: '03. Consent & Handoff Rules',
        detail: 'We configure strict opt-in checks, opt-out triggers, and instant notifications when a customer replies.',
      },
      {
        step: '04. Ongoing Tuning',
        detail: 'We review response patterns with you and refine timing and message clarity over time.',
      },
    ],
    faqs: [
      {
        question: 'Will automated follow-ups sound generic or spammy?',
        answer: 'No. Messages are tailored to your business voice, reference the specific service requested, and can be held for human approval before sending.',
      },
      {
        question: 'What happens as soon as a customer replies?',
        answer: 'Automated follow-ups stop immediately for that thread and alert your designated team member so a real person can continue the conversation.',
      },
    ],
    relatedSlugs: ['ai-customer-acquisition', 'ai-phone-agents', 'ai-appointment-booking'],
  },
  {
    slug: 'ai-video-generation',
    navTitle: 'AI Video Generation',
    h1: 'AI Video Generation & Business Marketing Production',
    seoTitle: 'AI Video Generation Services & Video Marketing | AI Services Near Me',
    metaDescription:
      'Produce business commercials, social media ads, product demonstrations, spokesperson videos, and short-form Reels, Shorts, and TikTok content using AI.',
    availability: 'available_now',
    availabilityLabel: 'Available Now',
    shortDescription:
      'Create professional business commercials, social media ads, product demos, spokesperson clips, and short-form videos using modern AI production workflows.',
    overview: [
      'Video consistently communicates trust, demonstrates products clearly, and captures attention across websites and social feeds—yet traditional film shoots often cost thousands of dollars and take weeks to coordinate.',
      'AI Services Near Me combines AI video generation tools with human scriptwriting, brand direction, and quality editing to produce clean, purposeful marketing videos tailored to small and medium-sized businesses.',
    ],
    problemsAddressed: [
      'High cost and scheduling friction of traditional video crews and studio shoots.',
      'Business owners who dislike appearing on camera but still need engaging brand content.',
      'Inconsistent posting across YouTube Shorts, Instagram Reels, Facebook, and TikTok.',
      'Static product or service pages that need clear visual explainers.',
    ],
    businessBenefits: [
      'Faster turnaround from concept and script to publish-ready video assets.',
      'Consistent visual branding matched to your colors, messaging, and target audience.',
      'Formats sized properly for landscape web embeds and vertical social feeds.',
      'Full creative review and approval before final delivery.',
    ],
    capabilities: [
      'Business commercials for websites and local digital campaigns',
      'Social media advertisements sized for Facebook, Instagram, and TikTok',
      'Product demonstrations and service walk-throughs',
      'AI-generated spokesperson videos with natural pacing',
      'Educational and FAQ explainer videos',
      'YouTube Shorts, Instagram Reels, and vertical short-form clips',
      'Custom animated brand and process videos',
    ],
    industryApplications: [
      {
        industry: 'Retail Businesses',
        slug: '/industries/retail-businesses',
        useCase: 'Highlighting seasonal promotions, store showcases, and featured merchandise.',
      },
      {
        industry: 'E-Commerce Businesses',
        slug: '/industries/ecommerce-businesses',
        useCase: 'Creating product feature demonstrations and paid social creative variations.',
      },
      {
        industry: 'Professional Service Providers',
        slug: '/industries/professional-service-providers',
        useCase: 'Publishing concise educational explainers that answer common client questions.',
      },
    ],
    implementationSteps: [
      {
        step: '01. Project Brief & Goals',
        detail: 'Submit your video goals, target audience, duration, and platform preferences via our request form.',
      },
      {
        step: '02. Script & Visual Direction',
        detail: 'We prepare a clear script and visual storyboard for your review before generation begins.',
      },
      {
        step: '03. AI Production & Human Editing',
        detail: 'We generate scenes, voiceover, motion graphics, and captions, then refine pacing and audio manually.',
      },
      {
        step: '04. Review & Platform-Ready Delivery',
        detail: 'You review the draft, request revisions, and receive final files formatted for your target platforms.',
      },
    ],
    faqs: [
      {
        question: 'Can you match our existing logo, colors, and business messaging?',
        answer: 'Yes. Every video project incorporates your brand identity, approved script language, and specific call to action.',
      },
      {
        question: 'Do I have to be on camera?',
        answer: 'No. We can produce animated explainers, product-focused visuals, or AI-generated spokesperson videos so no filming is required on your end.',
      },
    ],
    relatedSlugs: ['ai-lead-generation', 'ai-customer-acquisition', 'ai-consulting'],
  },
  {
    slug: 'ai-lead-generation',
    navTitle: 'AI Lead Generation',
    h1: 'AI Lead Generation Systems for Local and Nationwide Businesses',
    seoTitle: 'AI Lead Generation Services | AI Services Near Me',
    metaDescription:
      'Build practical AI-assisted lead generation workflows that pair targeted content, inquiry capture, and intelligent qualification for small businesses.',
    availability: 'consultation_only',
    availabilityLabel: 'Available via Consultation',
    shortDescription:
      'Combine intelligent inquiry capture, local visibility workflows, and automated qualification to grow steady business opportunities.',
    overview: [
      'Sustainable lead generation requires more than buying cold lists—it requires attracting buyers who genuinely need your service and guiding them smoothly to a conversation.',
      'Through a tailored consultation, we evaluate your market, website conversion paths, and marketing channels to design AI-assisted lead generation workflows that fit your budget and compliance boundaries.',
    ],
    complianceNote:
      'Lead generation outreach respects applicable advertising policies, anti-spam laws, and customer opt-in requirements.',
    problemsAddressed: [
      'Website visitors leaving without submitting an inquiry or asking a question.',
      'Difficulty producing consistent educational content and local marketing campaigns.',
      'Unqualified inquiries consuming valuable sales team time.',
    ],
    businessBenefits: [
      'Interactive inquiry capture tools that guide prospects to the right service.',
      'Structured qualification data collected before your team gets on the phone.',
      'Coordinated alignment between marketing content and sales follow-up.',
    ],
    capabilities: [
      'Interactive assessment and lead-capture workflow design',
      'AI-assisted content and campaign production support',
      'Landing page conversion structure and SEO fundamentals',
      'Automated lead routing and priority scoring rules',
    ],
    industryApplications: [
      {
        industry: 'Roofing & Home Improvement',
        slug: '/industries/roofing-home-improvement',
        useCase: 'Structured estimate request funnels with automatic service-area qualification.',
      },
      {
        industry: 'Small Business Owners',
        slug: '/industries/small-business-owners',
        useCase: 'Turning existing website traffic into organized consultation inquiries.',
      },
    ],
    implementationSteps: [
      {
        step: '01. Channel & Audience Evaluation',
        detail: 'We assess where your best customers currently find you and where friction occurs.',
      },
      {
        step: '02. Capture & Qualification Architecture',
        detail: 'We build clear forms, interactive questionnaires, and routing logic.',
      },
      {
        step: '03. Follow-Up Integration',
        detail: 'Captured leads connect directly into your notification and follow-up pipeline.',
      },
    ],
    faqs: [
      {
        question: 'Do you sell scraped contact lists or spam cold emails?',
        answer: 'No. We focus on ethical, permission-based lead capture, inbound conversion optimization, and compliant customer reactivation.',
      },
    ],
    relatedSlugs: ['ai-customer-acquisition', 'ai-video-generation', 'ai-consulting'],
  },
  {
    slug: 'ai-automation-services',
    navTitle: 'AI Automation Services',
    h1: 'Custom AI Business Automation Services',
    seoTitle: 'AI Automation Services for Small Businesses | AI Services Near Me',
    metaDescription:
      'Eliminate repetitive administrative work with done-for-you AI automation services connecting your forms, emails, scheduling, and internal reporting.',
    availability: 'available_now',
    availabilityLabel: 'Available Now',
    shortDescription:
      'Streamline repetitive daily workflows—connecting customer inquiries, internal notifications, document summaries, and operational tasks.',
    overview: [
      'Small business teams spend hours every week copying information between emails, spreadsheets, calendars, and invoicing tools. Those manual handoffs slow down customer service and create avoidable errors.',
      'Our AI Automation Services map your everyday operational bottlenecks and implement reliable, transparent automations that save staff time while keeping humans firmly in control of key decisions.',
    ],
    problemsAddressed: [
      'Manual copy-pasting of customer requests between email, forms, and spreadsheets.',
      'Delayed internal handoffs between front-desk intake and fulfillment or sales.',
      'Time-consuming weekly summaries and status updates assembled by hand.',
    ],
    businessBenefits: [
      'Cleaner data flow across authorized business tools.',
      'More predictable response standards across every inquiry and request.',
      'Modular workflows that start small and expand as your team grows.',
    ],
    capabilities: [
      'Form-to-CRM and notification workflow automation',
      'AI-assisted inquiry summarization and routing',
      'Scheduled operational digests and daily lead reports',
      'Document intake sorting and checklist generation',
      'Webhook and API integrations with supported business software',
    ],
    industryApplications: [
      {
        industry: 'Professional Service Providers',
        slug: '/industries/professional-service-providers',
        useCase: 'Automating client intake summaries, consultation prep packets, and internal follow-up reminders.',
      },
      {
        industry: 'General Contractors',
        slug: '/industries/general-contractors',
        useCase: 'Organizing project inquiries, subcontractor reminders, and estimate follow-ups.',
      },
    ],
    implementationSteps: [
      {
        step: '01. Process Mapping',
        detail: 'We document one or two high-friction administrative tasks step by step.',
      },
      {
        step: '02. Automation Build & Safeguards',
        detail: 'We implement the workflow with validation checks, error notifications, and manual overrides.',
      },
      {
        step: '03. Team Walkthrough & Support',
        detail: 'We verify every step with your staff and provide ongoing maintenance as tools update.',
      },
    ],
    faqs: [
      {
        question: 'Can we automate just one task first before expanding?',
        answer: 'Yes. Starting with one concrete operational bottleneck is the best way to prove value quickly without overwhelming your team.',
      },
    ],
    relatedSlugs: ['ai-crm-automation', 'ai-agents', 'ai-consulting'],
  },
  {
    slug: 'ai-agents',
    navTitle: 'AI Agents for Business',
    h1: 'Custom AI Agents Built for Real Business Workflows',
    seoTitle: 'AI Agents for Business | AI Services Near Me',
    metaDescription:
      'Deploy practical AI agents that qualify leads, answer routine inquiries, summarize customer history, and prepare approved actions for your team.',
    availability: 'consultation_only',
    availabilityLabel: 'Available via Consultation',
    shortDescription:
      'Goal-oriented AI agents configured around your business policies, knowledge base, and human approval boundaries.',
    overview: [
      'Unlike rigid scripted chatbots that frustrate customers with dead-end menus, modern AI agents can reference your approved service details, understand nuanced customer questions, and execute well-defined workflow steps.',
      'We scope and configure custom AI agents through consultation so every capability is grounded in accurate business facts and clear escalation paths to your staff.',
    ],
    problemsAddressed: [
      'Customers asking routine questions about services, coverage areas, or booking steps outside business hours.',
      'Rigid website chat widgets that cannot handle real-world wording.',
      'Teams needing structured summaries of multi-message customer threads.',
    ],
    businessBenefits: [
      'Consistent, accurate answers grounded in your approved business information.',
      'Smooth escalation to human staff whenever a request requires judgment or custom pricing.',
      'Clear activity logs so owners can inspect what the agent said and recommended.',
    ],
    capabilities: [
      'Website inquiry assistant trained strictly on approved company documentation',
      'Lead qualification and routing agent with structured intake capture',
      'Internal sales prep agent summarizing customer history before calls',
      'Strict guardrails preventing unauthorized pricing promises or policy changes',
    ],
    industryApplications: [
      {
        industry: 'E-Commerce Businesses',
        slug: '/industries/ecommerce-businesses',
        useCase: 'Assisting shoppers with product questions, sizing guidance, and order-support routing.',
      },
      {
        industry: 'Real Estate Agents & Brokers',
        slug: '/industries/real-estate-agents-brokers',
        useCase: 'Capturing buyer criteria and scheduling callback requests around showings.',
      },
    ],
    implementationSteps: [
      {
        step: '01. Knowledge & Boundary Definition',
        detail: 'We gather approved FAQs, service details, and strict topics that always escalate to a human.',
      },
      {
        step: '02. Agent Configuration & Sandbox Testing',
        detail: 'We test dozens of realistic customer scenarios to confirm accuracy and tone.',
      },
      {
        step: '03. Supervised Deployment',
        detail: 'We launch with review monitoring and refine responses based on real inquiries.',
      },
    ],
    faqs: [
      {
        question: 'How do you prevent an AI agent from making up prices or promises?',
        answer: 'We constrain agents to approved knowledge boundaries, instruct them to defer custom quotes to your team, and test edge cases prior to launch.',
      },
    ],
    relatedSlugs: ['ai-customer-acquisition', 'ai-phone-agents', 'ai-automation-services'],
  },
  {
    slug: 'ai-phone-agents',
    navTitle: 'AI Phone Agents',
    h1: 'AI Phone Agents & Missed-Call Follow-Up Workflows',
    seoTitle: 'AI Phone Agents & Voice Follow-Up | AI Services Near Me',
    metaDescription:
      'Explore AI telephone follow-up and missed-call response systems designed with transparent caller disclosure, consent compliance, and human handoff.',
    availability: 'under_development',
    availabilityLabel: 'Under Development',
    shortDescription:
      'Voice-enabled call intake and telephone follow-up workflows currently in structured rollout with select consultation clients.',
    overview: [
      'For local service businesses, contractors, and dealerships, missed phone calls often represent immediate, high-intent buyers who simply call the next provider if nobody picks up.',
      'Our AI Phone Agent offerings are currently under active development and available for early scoping through consultation. We emphasize transparent voice disclosure, clean call transcripts, consent compliance, and seamless human transfer.',
    ],
    complianceNote:
      'AI voice and outbound telephone capabilities are subject to federal/state telemarketing regulations, caller disclosure requirements, customer consent, and carrier verification.',
    problemsAddressed: [
      'Unanswered incoming phone calls during peak hours or after-hours.',
      'Voicemails that sit unheard until the customer has already booked elsewhere.',
      'Lack of structured notes from initial customer phone inquiries.',
    ],
    businessBenefits: [
      'Immediate capture of caller name, contact details, and service need when staff cannot answer.',
      'Clean call summaries delivered straight to your dashboard or inbox.',
      'Priority routing for urgent customer situations.',
    ],
    capabilities: [
      'Missed-call text-back and callback request capture (available via consultation now)',
      'AI inbound call greeting and structured message intake (under development)',
      'Consent-based appointment reminder and follow-up calls (under development)',
      'Call transcript summarization and lead classification',
    ],
    industryApplications: [
      {
        industry: 'Appliance Sales & Repair',
        slug: '/industries/appliance-sales-repair',
        useCase: 'Capturing appliance model details and service requests while technicians are on calls.',
      },
      {
        industry: 'Automotive Dealerships',
        slug: '/industries/automotive-dealerships',
        useCase: 'Identifying missed sales calls and triggering timely dealership BDC follow-up.',
      },
    ],
    implementationSteps: [
      {
        step: '01. Call Flow & Compliance Review',
        detail: 'We evaluate your phone carrier, call volume, disclosure rules, and handoff hours.',
      },
      {
        step: '02. Pilot Configuration',
        detail: 'We start with missed-call intake and structured transcripts before enabling expanded voice workflows.',
      },
    ],
    faqs: [
      {
        question: 'Is AI Phone Agent ready for immediate self-service activation?',
        answer: 'Full voice agent workflows are currently under development and scoped individually via consultation. Missed-call follow-up workflows can be discussed during your free consultation today.',
      },
    ],
    relatedSlugs: ['ai-customer-follow-up', 'ai-appointment-booking', 'ai-agents'],
  },
  {
    slug: 'ai-appointment-booking',
    navTitle: 'AI Appointment Booking',
    h1: 'AI Appointment Booking & Scheduling Automation',
    seoTitle: 'AI Appointment Booking Services | AI Services Near Me',
    metaDescription:
      'Reduce scheduling back-and-forth with AI appointment booking workflows integrated with Google Calendar, Calendly, or human confirmation queues.',
    availability: 'consultation_only',
    availabilityLabel: 'Available via Consultation',
    shortDescription:
      'Turn qualified customer conversations into organized appointment requests or verified calendar bookings without endless tag.',
    overview: [
      'Going back and forth over five emails or phone calls just to pick a consultation or estimate time causes busy prospects to lose momentum.',
      'We implement appointment booking workflows that collect preferred times, verify availability when connected to an authorized calendar tool such as Google Calendar or Calendly, and keep unverified requests clearly marked as pending until your team confirms.',
    ],
    complianceNote:
      'Direct automatic booking requires an authorized calendar integration (such as Google Calendar or Calendly); otherwise requests are logged as pending for manual staff confirmation.',
    problemsAddressed: [
      'Double-booked appointments or missed calendar entries.',
      'Lost leads caused by slow back-and-forth scheduling messages.',
      'No-shows from missing confirmation or reminder messages.',
    ],
    businessBenefits: [
      'Clearer booking experience for prospects across mobile and desktop.',
      'Reduced administrative scheduling time for owners and reception staff.',
      'Organized pending vs. confirmed appointment tracking in one place.',
    ],
    capabilities: [
      'Qualification-first consultation request flows',
      'Google Calendar and Calendly integration support when authorized',
      'Pending appointment review and one-click confirmation workflow',
      'Automated reminder drafting subject to customer communication preferences',
    ],
    industryApplications: [
      {
        industry: 'Real Estate Agents & Brokers',
        slug: '/industries/real-estate-agents-brokers',
        useCase: 'Coordinating buyer consultations and listing walkthrough requests.',
      },
      {
        industry: 'Professional Service Providers',
        slug: '/industries/professional-service-providers',
        useCase: 'Booking discovery calls with pre-call context collected upfront.',
      },
    ],
    implementationSteps: [
      {
        step: '01. Calendar & Buffer Rules',
        detail: 'We define your working windows, travel buffers, and appointment types.',
      },
      {
        step: '02. Integration & Confirmation Flow',
        detail: 'We connect your preferred scheduling tool or configure a staff-confirmed booking queue.',
      },
    ],
    faqs: [
      {
        question: 'Will appointments automatically show as confirmed without calendar access?',
        answer: 'No. Unless a verified calendar integration checks real availability, appointment requests remain clearly marked as pending until your team confirms them.',
      },
    ],
    relatedSlugs: ['ai-customer-acquisition', 'ai-crm-automation', 'ai-customer-follow-up'],
  },
  {
    slug: 'ai-crm-automation',
    navTitle: 'AI CRM Automation',
    h1: 'AI CRM Automation & Sales Pipeline Organization',
    seoTitle: 'AI CRM Automation Services | AI Services Near Me',
    metaDescription:
      'Keep your CRM clean, prioritized, and actionable with AI lead classification, activity summaries, and automated follow-up reminders.',
    availability: 'consultation_only',
    availabilityLabel: 'Available via Consultation',
    shortDescription:
      'Eliminate messy CRM records with intelligent lead tagging, communication history analysis, and daily priority summaries.',
    overview: [
      'Many businesses invest in CRM software only to find it cluttered with outdated records, inconsistent notes, and unworked leads because busy teams lack time to maintain it.',
      'Our AI CRM Automation service connects authorized APIs or structured intake workflows to organize lead status, classify temperature (hot, warm, cold), and generate clean daily priority lists.',
    ],
    complianceNote:
      'Third-party CRM integrations depend on your CRM plan’s API access, permissions, and technical compatibility.',
    problemsAddressed: [
      'Sales reps spending hours updating notes instead of speaking with buyers.',
      'Managers lacking an accurate view of active vs. stalled opportunities.',
      'Duplicate or incomplete lead entries arriving from separate web forms.',
    ],
    businessBenefits: [
      'Cleaner pipeline visibility for business owners and sales managers.',
      'Faster identification of high-priority leads needing immediate attention.',
      'Consistent follow-up dates and structured internal notes.',
    ],
    capabilities: [
      'Automated lead categorization and priority scoring rules',
      'Conversation history summarization for rapid pre-call review',
      'Daily sales opportunity digest reports',
      'Authorized webhook and API sync with compatible CRM platforms',
    ],
    industryApplications: [
      {
        industry: 'Automotive Dealerships',
        slug: '/industries/automotive-dealerships',
        useCase: 'Surfacing neglected opportunities and unanswered messages inside dealership sales workflows.',
      },
      {
        industry: 'Small Business Owners',
        slug: '/industries/small-business-owners',
        useCase: 'Moving from scattered notebooks and inboxes to a structured, searchable lead dashboard.',
      },
    ],
    implementationSteps: [
      {
        step: '01. CRM & Data Hygiene Audit',
        detail: 'We inspect your existing CRM fields, API capabilities, and pipeline stages.',
      },
      {
        step: '02. Sync & Classification Setup',
        detail: 'We map intake fields, hot/warm/cold criteria, and daily reporting outputs.',
      },
    ],
    faqs: [
      {
        question: 'What if we do not have a CRM yet?',
        answer: 'We can recommend affordable, right-sized CRM options during your consultation or start with a streamlined lead management workspace.',
      },
    ],
    relatedSlugs: ['ai-automation-services', 'ai-customer-acquisition', 'ai-consulting'],
  },
  {
    slug: 'ai-consulting',
    navTitle: 'AI Business Consulting',
    h1: 'Practical AI Consulting for Small & Medium-Sized Businesses',
    seoTitle: 'AI Consulting Services for Small Businesses | AI Services Near Me',
    metaDescription:
      'Get clear, jargon-free AI consulting from Phoenixville, PA to nationwide businesses. Identify practical automation opportunities without hype.',
    availability: 'available_now',
    availabilityLabel: 'Available Now',
    shortDescription:
      'Plain-English AI strategy and implementation roadmaps designed for business owners who want practical results, not hype.',
    overview: [
      'Every week brings dozens of new AI tools and bold claims, making it hard for business owners to tell what actually saves time from what wastes budget.',
      'AI Services Near Me (a division of IC Solutions Inc.) provides grounded, business-first AI consulting. We start by understanding your workflows, staff capacity, and customer journey—then recommend only the tools and automations that genuinely fit.',
    ],
    problemsAddressed: [
      'Uncertainty over where AI can realistically help your specific business model.',
      'Wasted spend on overlapping software subscriptions that teams never adopt.',
      'Concerns about data privacy, customer trust, and maintaining personal service quality.',
    ],
    businessBenefits: [
      'Clear, prioritized roadmap ranked by practicality and ease of adoption.',
      'Honest evaluation of what should stay human versus what can be automated.',
      'Guidance on privacy, consent, and cost control before buying new tools.',
    ],
    capabilities: [
      'Operational workflow audit and AI readiness review',
      'Vendor and tool evaluation tailored to small-business budgets',
      'Customer acquisition, follow-up, and marketing automation blueprints',
      'Staff onboarding guidance and human-oversight policies',
    ],
    industryApplications: [
      {
        industry: 'Small Business Owners',
        slug: '/industries/small-business-owners',
        useCase: 'Building a realistic 90-day AI adoption plan without hiring an internal IT department.',
      },
      {
        industry: 'Retail Businesses',
        slug: '/industries/retail-businesses',
        useCase: 'Identifying practical marketing, inventory-communication, and customer retention tools.',
      },
    ],
    implementationSteps: [
      {
        step: '01. Free Initial Consultation',
        detail: 'A candid conversation about your business goals, bottlenecks, and current tools.',
      },
      {
        step: '02. Practical Action Blueprint',
        detail: 'We outline specific recommended workflows, expected scope, and any prerequisites.',
      },
      {
        step: '03. Optional Done-for-You Implementation',
        detail: 'When ready, our team builds, integrates, and supports the approved workflows.',
      },
    ],
    faqs: [
      {
        question: 'Is the initial consultation really free and obligation-free?',
        answer: 'Yes. Our first consultation is designed to understand your business and determine whether AI automation is a practical fit.',
      },
    ],
    relatedSlugs: ['ai-automation-services', 'ai-customer-acquisition', 'ai-video-generation'],
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES_CATALOG.find((s) => s.slug === slug);
}
