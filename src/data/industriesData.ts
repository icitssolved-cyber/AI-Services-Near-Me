export interface IndustryDetail {
  slug: string;
  name: string;
  shortSummary: string;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  overview: string;
  challenges: string[];
  aiUseCases: { title: string; description: string }[];
  recommendedServiceSlugs: string[];
  specialLink?: { label: string; to: string };
}

export const INDUSTRIES_CATALOG: IndustryDetail[] = [
  {
    slug: 'automotive-dealerships',
    name: 'Automotive Dealerships',
    shortSummary: 'AI BDC follow-up, missed-call analysis, 30-to-180-day lead reactivation, and dealership video ads.',
    h1: 'AI Solutions for Automotive Dealerships',
    seoTitle: 'AI Solutions for Automotive Dealerships | AI Services Near Me',
    metaDescription:
      'Discover how automotive dealerships use AI BDC workflows, lead reactivation, and AI video marketing to recover overlooked buyers with salesperson approval controls.',
    overview:
      'Automotive dealerships manage high inquiry volumes across phone calls, showroom traffic, website trade-in forms, and online marketplaces. AI Services Near Me helps dealerships identify neglected leads, organize hot/warm/cold buyer queues, and produce vehicle and brand marketing videos.',
    challenges: [
      'Internet leads and marketplace messages going unanswered during busy showroom weekends.',
      'Missed incoming calls and text threads slipping past overwhelmed BDC or sales desks.',
      'Hundreds of 30-, 60-, 90-, and 180-day shoppers sitting idle in the CRM.',
    ],
    aiUseCases: [
      {
        title: 'AI BDC & Lead Prioritization',
        description: 'Review inbound inquiries, surface unanswered texts and missed calls, and classify hot, warm, and cold prospects for your sales floor.',
      },
      {
        title: 'Aged Lead Reactivation (30–180 Days)',
        description: 'Prepare personalized, salesperson-approved check-ins for previous shoppers who never purchased.',
      },
      {
        title: 'Dealership Commercials & Short-Form Social Videos',
        description: 'Create engaging vehicle highlight reels, service department promos, and local awareness videos without costly production crews.',
      },
    ],
    recommendedServiceSlugs: ['ai-customer-acquisition', 'ai-customer-follow-up', 'ai-video-generation'],
    specialLink: { label: 'Explore Dedicated Automotive AI BDC Page', to: '/automotive-ai-bdc' },
  },
  {
    slug: 'automotive-sales-professionals',
    name: 'Automotive Sales Professionals',
    shortSummary: 'Personal lead organization, consistent prospect check-ins, and personal brand video content.',
    h1: 'AI Tools & Services for Automotive Sales Professionals',
    seoTitle: 'AI Services for Automotive Sales Professionals | AI Services Near Me',
    metaDescription:
      'Help automotive sales consultants stay on top of every prospect, organize follow-up reminders, and stand out locally with AI video content.',
    overview:
      'Top-performing automotive sales professionals build long-term books of repeat and referral business, but showroom floor schedules leave little time for consistent follow-up and personal marketing.',
    challenges: [
      'Juggling active showroom customers while trying to follow up with last month’s test drives.',
      'Remembering lease maturity dates, check-in milestones, and trade-in conversations.',
      'Standing out online in a crowded local dealership market.',
    ],
    aiUseCases: [
      {
        title: 'Structured Personal Follow-Up',
        description: 'Draft thoughtful check-in messages for test-drive visitors and past buyers—always reviewed and approved by you before sending.',
      },
      {
        title: 'Personal Brand & Walk-Around Videos',
        description: 'Produce clean introductory commercials and short-form social clips highlighting why buyers enjoy working with you.',
      },
      {
        title: 'Daily Priority Opportunity Lists',
        description: 'Start each morning knowing exactly which warm prospects deserve your first calls.',
      },
    ],
    recommendedServiceSlugs: ['ai-customer-follow-up', 'ai-video-generation', 'ai-crm-automation'],
    specialLink: { label: 'View Automotive AI BDC Simulation', to: '/automotive-ai-bdc' },
  },
  {
    slug: 'real-estate-agents-brokers',
    name: 'Real Estate Agents & Brokers',
    shortSummary: 'Prompt buyer/seller inquiry qualification, long-term nurture, and property marketing videos.',
    h1: 'AI Services for Real Estate Agents and Brokers',
    seoTitle: 'AI Services for Real Estate Agents & Brokers | AI Services Near Me',
    metaDescription:
      'Automate buyer and seller lead follow-up, consultation scheduling, and neighborhood marketing videos for real estate agents and brokerages.',
    overview:
      'Real estate transactions often unfold over months, yet buyers expect an immediate response when they inquire about a property. We help agents and brokers stay responsive while showing homes and negotiating deals.',
    challenges: [
      'Missing time-sensitive listing inquiries while driving between showings or closings.',
      'Keeping long-horizon buyers and future sellers engaged over 3 to 12 months.',
      'Producing consistent market update and listing promotion videos.',
    ],
    aiUseCases: [
      {
        title: 'Instant Inquiry Qualification & Intake',
        description: 'Capture buyer timeline, preferred neighborhoods, and financing readiness cleanly before your callback.',
      },
      {
        title: 'Long-Term Seller & Buyer Nurture',
        description: 'Maintain polite, helpful check-ins so prospects think of you first when ready to move.',
      },
      {
        title: 'AI Real Estate Marketing Videos',
        description: 'Generate neighborhood spotlights, educational buyer guides, and social Reels that build local authority.',
      },
    ],
    recommendedServiceSlugs: ['ai-customer-acquisition', 'ai-appointment-booking', 'ai-video-generation'],
  },
  {
    slug: 'general-contractors',
    name: 'General Contractors',
    shortSummary: 'Capture job inquiries on-site, follow up on sent estimates, and showcase craftsmanship via video.',
    h1: 'AI Automation & Marketing for General Contractors',
    seoTitle: 'AI Services for General Contractors | AI Services Near Me',
    metaDescription:
      'Help general contractors capture missed calls, follow up on remodeling estimates, and streamline client intake without evening paperwork.',
    overview:
      'General contractors spend their days managing crews, suppliers, and active job sites—leaving phone inquiries and estimate follow-ups pushed to late evenings or weekends.',
    challenges: [
      'Homeowners calling the next contractor when calls go to voicemail during site work.',
      'Sent bids and remodeling proposals going cold without a structured check-in.',
      'Collecting project scope, location, and rough timeline details before scheduling site visits.',
    ],
    aiUseCases: [
      {
        title: 'Structured Project Intake & Filtering',
        description: 'Collect project type, zip code, and timeline upfront so you prioritize jobs that fit your crew.',
      },
      {
        title: 'Automated Estimate Follow-Up',
        description: 'Send polite, human-approved check-ins after delivering a bid to answer homeowner questions.',
      },
      {
        title: 'Before-and-After & Brand Explainer Videos',
        description: 'Turn completed project stories into professional commercials and social clips.',
      },
    ],
    recommendedServiceSlugs: ['ai-customer-follow-up', 'ai-automation-services', 'ai-video-generation'],
  },
  {
    slug: 'roofing-home-improvement',
    name: 'Roofing & Home Improvement Companies',
    shortSummary: 'Fast inspection booking, storm-season inquiry handling, and quote follow-up workflows.',
    h1: 'AI Services for Roofing and Home Improvement Companies',
    seoTitle: 'AI Services for Roofing & Home Improvement | AI Services Near Me',
    metaDescription:
      'Respond faster to homeowner inspection requests, follow up on roofing and remodeling quotes, and produce local video ads with AI Services Near Me.',
    overview:
      'Roofing, siding, window, and remodeling companies face sudden demand spikes after severe weather and seasonal rushes. Practical AI intake and follow-up ensures urgent homeowner inquiries are never overlooked.',
    challenges: [
      'High call and form spikes during storm seasons overwhelming office staff.',
      'Homeowners requesting multiple quotes and choosing the first responsive company.',
      'Tracking inspection appointments and post-estimate follow-ups across multiple crews.',
    ],
    aiUseCases: [
      {
        title: 'Rapid Inspection Request Capture',
        description: 'Organize inbound roof, siding, or remodel inquiries by urgency and service area.',
      },
      {
        title: 'Quote Reactivation & Seasonal Check-Ins',
        description: 'Follow up cleanly on deferred repairs and open quotes with homeowner consent.',
      },
      {
        title: 'Local Commercial & Educational Videos',
        description: 'Educate homeowners on inspection steps, material choices, and maintenance tips via short-form video.',
      },
    ],
    recommendedServiceSlugs: ['ai-customer-acquisition', 'ai-appointment-booking', 'ai-video-generation'],
  },
  {
    slug: 'appliance-sales-repair',
    name: 'Appliance Sales & Repair Businesses',
    shortSummary: 'Service intake organization, showroom quote follow-up, and local promotional videos.',
    h1: 'AI Services for Appliance Sales and Repair Businesses',
    seoTitle: 'AI Services for Appliance Sales & Repair | AI Services Near Me',
    metaDescription:
      'Streamline service call intake, follow up on showroom appliance quotes, and market your local appliance business with practical AI solutions.',
    overview:
      'Independent appliance dealers and repair teams compete directly with national big-box chains by delivering personal service and reliable repairs. AI automation helps small teams keep up with incoming repair requests and showroom quotes.',
    challenges: [
      'Missing service calls while technicians are diagnosing units in customer homes.',
      'Collecting appliance brand, model, and symptom information before dispatching.',
      'Following up with showroom shoppers comparing refrigerator, washer, or kitchen packages.',
    ],
    aiUseCases: [
      {
        title: 'Service Request Intake & Triage',
        description: 'Gather unit type, symptoms, and preferred service window cleanly before a dispatcher calls back.',
      },
      {
        title: 'Showroom Quote Follow-Up',
        description: 'Check in with appliance shoppers who visited your floor or requested delivery pricing.',
      },
      {
        title: 'Promotional & Care-Tip Videos',
        description: 'Produce local video ads highlighting in-stock models, service expertise, and seasonal maintenance.',
      },
    ],
    recommendedServiceSlugs: ['ai-customer-follow-up', 'ai-automation-services', 'ai-video-generation'],
  },
  {
    slug: 'retail-businesses',
    name: 'Retail Businesses',
    shortSummary: 'Seasonal video promotions, customer inquiry automation, and repeat-shopper engagement.',
    h1: 'AI Services for Local and Multi-Location Retail Businesses',
    seoTitle: 'AI Services for Retail Businesses | AI Services Near Me',
    metaDescription:
      'Grow foot traffic and customer engagement for retail stores with AI video marketing, automated customer responses, and practical workflow automation.',
    overview:
      'Independent retailers wear every hat—merchandising, staffing, inventory, and marketing. AI Services Near Me helps retail owners maintain a polished marketing presence and timely customer communication without hiring a large agency.',
    challenges: [
      'Limited time to create fresh social media ads for seasonal arrivals and store events.',
      'Repetitive customer inquiries about stock, custom orders, and store services.',
      'Keeping past customers engaged between holiday peaks.',
    ],
    aiUseCases: [
      {
        title: 'AI Commercials & Social Reels',
        description: 'Publish crisp promotional videos for new arrivals, gift guides, and local sales.',
      },
      {
        title: 'Customer Inquiry & Special-Order Tracking',
        description: 'Organize customer requests and notify shoppers promptly when orders arrive.',
      },
      {
        title: 'Consent-Based Repeat Customer Outreach',
        description: 'Keep opted-in VIP shoppers informed about store events and loyalty promotions.',
      },
    ],
    recommendedServiceSlugs: ['ai-video-generation', 'ai-customer-follow-up', 'ai-consulting'],
  },
  {
    slug: 'professional-service-providers',
    name: 'Professional Service Providers',
    shortSummary: 'Consultation intake workflows, client follow-up, and authority-building explainer videos.',
    h1: 'AI Services for Professional Service Providers',
    seoTitle: 'AI Services for Professional Service Providers | AI Services Near Me',
    metaDescription:
      'Support accounting, legal, insurance, consulting, and advisory practices with structured client intake, scheduling workflows, and educational AI videos.',
    overview:
      'Accountants, insurance agencies, consultants, and specialty service firms rely on trust, responsiveness, and clear communication. We implement disciplined AI workflows that respect confidentiality and professional standards.',
    challenges: [
      'Prospective clients waiting days for an initial consultation callback during peak seasons.',
      'Administrative hours spent gathering background details prior to discovery calls.',
      'Explaining complex services clearly to prospective clients online.',
    ],
    aiUseCases: [
      {
        title: 'Structured Consultation Intake',
        description: 'Capture inquiry scope, preferred contact method, and appointment requests cleanly.',
      },
      {
        title: 'Educational Explainer Videos',
        description: 'Answer common client questions with clear, trustworthy AI spokesperson or animated videos.',
      },
      {
        title: 'Administrative Workflow Automation',
        description: 'Summarize intake submissions and organize follow-up reminders for your advisory team.',
      },
    ],
    recommendedServiceSlugs: ['ai-consulting', 'ai-appointment-booking', 'ai-video-generation'],
  },
  {
    slug: 'ecommerce-businesses',
    name: 'E-Commerce Businesses',
    shortSummary: 'Product demonstration videos, social ad variations, and customer support routing.',
    h1: 'AI Services for E-Commerce Brands and Online Stores',
    seoTitle: 'AI Services for E-Commerce Businesses | AI Services Near Me',
    metaDescription:
      'Accelerate product marketing video creation, automate customer pre-sale inquiry responses, and streamline e-commerce operations with AI Services Near Me.',
    overview:
      'Online stores need fresh creative for product pages and social ads alongside fast answers to pre-purchase shopper questions. Our done-for-you services help lean e-commerce teams scale output without ballooning overhead.',
    challenges: [
      'Producing product demos and short-form ad variations across large catalogs.',
      'Pre-purchase questions about compatibility, sizing, or shipping delaying checkout.',
      'Manual sorting of wholesale, bulk-order, and customer inquiries.',
    ],
    aiUseCases: [
      {
        title: 'AI Product Demonstration & Ad Videos',
        description: 'Create clean product explainers, TikTok/Reels ads, and YouTube Shorts tailored to each SKU.',
      },
      {
        title: 'Pre-Sale & Wholesale Inquiry Routing',
        description: 'Qualify B2B or high-value buyer inquiries and route them immediately to your team.',
      },
      {
        title: 'Post-Inquiry Follow-Up Workflows',
        description: 'Keep opted-in shoppers and wholesale leads engaged with helpful follow-up sequences.',
      },
    ],
    recommendedServiceSlugs: ['ai-video-generation', 'ai-agents', 'ai-automation-services'],
  },
  {
    slug: 'small-business-owners',
    name: 'Small Business Owners',
    shortSummary: 'Accessible, done-for-you AI roadmaps, automated follow-up, and practical marketing support.',
    h1: 'Accessible AI Solutions Built for Small Business Owners',
    seoTitle: 'AI Solutions for Small Business Owners | AI Services Near Me',
    metaDescription:
      'Practical, affordable, done-for-you AI automation, customer follow-up, and marketing video services built specifically for everyday small business owners.',
    overview:
      'You do not need an in-house engineering team or enterprise budget to benefit from artificial intelligence. AI Services Near Me translates complex AI tools into clear, manageable workflows built around how small businesses actually operate.',
    challenges: [
      'Not knowing which AI tools are practical versus overhyped.',
      'Wearing too many hats—sales, operations, customer follow-up, and marketing.',
      'Needing reliable support without hiring full-time technical staff.',
    ],
    aiUseCases: [
      {
        title: 'Done-for-You Customer Follow-Up',
        description: 'Ensure every web inquiry and callback request receives a prompt, professional response.',
      },
      {
        title: 'Affordable Business Video Marketing',
        description: 'Launch polished commercials and social clips without studio production costs.',
      },
      {
        title: 'Step-by-Step AI Consulting & Support',
        description: 'Start with one high-impact workflow and expand at a comfortable pace.',
      },
    ],
    recommendedServiceSlugs: ['ai-consulting', 'ai-customer-acquisition', 'ai-video-generation'],
  },
];

export function getIndustryBySlug(slug: string): IndustryDetail | undefined {
  return INDUSTRIES_CATALOG.find((i) => i.slug === slug);
}
