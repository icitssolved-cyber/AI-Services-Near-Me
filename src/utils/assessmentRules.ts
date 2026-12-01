export interface AssessmentAnswers {
  industry: string;
  employeeCount: string;
  leadSource: string;
  monthlyInquiries: string;
  currentFollowUp: string;
  tasksToAutomate: string[];
  interestedInVideo: 'yes' | 'exploring' | 'no';
  biggestChallenge: string;
}

export interface RecommendedServiceItem {
  slug: string;
  title: string;
  availability: 'Available Now' | 'Under Development' | 'Available via Consultation';
  rationale: string;
}

export interface AssessmentRecommendation {
  headline: string;
  summary: string;
  priorityFocus: string[];
  recommendedServices: RecommendedServiceItem[];
  implementationNotes: string[];
  transparencyNote: string;
}

export function evaluateBusinessAssessment(
  answers: AssessmentAnswers
): AssessmentRecommendation {
  const services: RecommendedServiceItem[] = [];
  const priorityFocus: string[] = [];
  const implementationNotes: string[] = [];

  const isAutomotive =
    answers.industry === 'Automotive Dealership' ||
    answers.industry === 'Automotive Sales Professional';

  const highInquiryVolume =
    answers.monthlyInquiries === '50–150' || answers.monthlyInquiries === '150+';

  const manualOrInconsistentFollowUp =
    answers.currentFollowUp === 'Manual when time permits' ||
    answers.currentFollowUp === 'Minimal or no structured follow-up' ||
    answers.currentFollowUp === 'Basic email templates only';

  const wantsFollowUp =
    answers.tasksToAutomate.includes('Lead follow-up & reactivation') ||
    answers.tasksToAutomate.includes('Customer inquiry responses') ||
    manualOrInconsistentFollowUp;

  const wantsAppointments = answers.tasksToAutomate.includes('Appointment scheduling');
  const wantsPhone = answers.tasksToAutomate.includes('Missed call & phone handling');
  const wantsCrm = answers.tasksToAutomate.includes('CRM updates & lead sorting');
  const wantsLeadGen = answers.tasksToAutomate.includes('New lead generation');

  if (isAutomotive) {
    services.push({
      slug: '/automotive-ai-bdc',
      title: 'Automotive AI BDC & Lead Reactivation',
      availability: 'Available Now',
      rationale:
        'Tailored for automotive sales workflows—analyzing unanswered inquiries, classifying hot/warm/cold buyers, and preparing salesperson-approved outreach for 30-, 60-, 90-, and 180-day leads.',
    });
    priorityFocus.push(
      'Recover overlooked dealership inquiries and organize 30- to 180-day follow-up queues with salesperson approval controls.'
    );
  }

  if (wantsFollowUp || !isAutomotive) {
    services.push({
      slug: '/ai-customer-acquisition',
      title: 'AI Customer Acquisition & Follow-Up Agent',
      availability: 'Available Now',
      rationale: manualOrInconsistentFollowUp
        ? 'Your current follow-up process leaves room for missed opportunities. A structured AI follow-up workflow can draft timely, personalized replies and prioritize active prospects.'
        : 'Supports consistent lead qualification, personalized outreach, and daily sales opportunity summaries while preserving human oversight.',
    });
    priorityFocus.push(
      'Establish consistent, prompt responses to inbound inquiries with clear human approval checkpoints.'
    );
  }

  if (answers.interestedInVideo === 'yes' || answers.interestedInVideo === 'exploring') {
    services.push({
      slug: '/ai-video-generation',
      title: 'AI Video Generation & Marketing',
      availability: 'Available Now',
      rationale:
        answers.interestedInVideo === 'yes'
          ? 'You indicated direct interest in AI video marketing. We produce business commercials, short-form Reels/Shorts/TikTok clips, product demos, and spokesperson videos.'
          : 'Short-form promotional and educational videos can strengthen visibility alongside your lead generation channels without traditional studio overhead.',
    });
    priorityFocus.push(
      'Build repeatable commercial and short-form social video assets tailored to your primary customer channels.'
    );
  }

  if (wantsAppointments) {
    services.push({
      slug: '/ai-appointment-booking',
      title: 'AI Appointment Booking Workflows',
      availability: 'Available via Consultation',
      rationale:
        'Connects qualified inquiries directly to structured scheduling requests or calendar workflows once platform permissions are verified.',
    });
  }

  if (wantsPhone) {
    services.push({
      slug: '/ai-phone-agents',
      title: 'AI Phone Follow-Up & Missed-Call Workflows',
      availability: 'Available via Consultation',
      rationale:
        'Helps capture missed calls and structure outbound follow-up subject to consent and telephony carrier rules.',
    });
  }

  if (wantsCrm) {
    services.push({
      slug: '/ai-crm-automation',
      title: 'AI CRM Automation & Lead Organization',
      availability: 'Available via Consultation',
      rationale:
        'Reduces manual data entry by categorizing inbound leads and logging activity summaries into compatible CRM tools.',
    });
  }

  if (wantsLeadGen && !services.some((s) => s.slug === '/ai-lead-generation')) {
    services.push({
      slug: '/ai-lead-generation',
      title: 'AI Lead Generation Systems',
      availability: 'Available via Consultation',
      rationale:
        'Aligns your inbound capture forms, local search visibility, and content outreach to expand qualified business inquiries.',
    });
  }

  if (services.length < 2) {
    services.push({
      slug: '/ai-consulting',
      title: 'Business AI Strategy & Consulting',
      availability: 'Available Now',
      rationale:
        'A focused operational review to pinpoint practical, affordable AI workflows matched to your current team size and tools.',
    });
  }

  // Deduplicate by slug and keep top 4 focused recommendations
  const uniqueServices = services.filter(
    (item, idx, arr) => arr.findIndex((other) => other.slug === item.slug) === idx
  ).slice(0, 4);

  if (highInquiryVolume) {
    priorityFocus.push(
      `With ${answers.monthlyInquiries} monthly inquiries, automated hot/warm/cold lead classification can help your team focus first on ready-to-act prospects.`
    );
  } else {
    priorityFocus.push(
      'Start with one focused workflow so your team can adopt AI practically without disrupting existing daily operations.'
    );
  }

  implementationNotes.push(
    `Team Profile: Configured for a ${answers.employeeCount} ${answers.industry.toLowerCase()} organization acquiring leads primarily through ${answers.leadSource.toLowerCase()}.`
  );
  implementationNotes.push(
    'Platform & Consent Readiness: Integrations and automated messaging depend on customer consent, platform permissions, and your existing CRM or phone systems.'
  );
  implementationNotes.push(
    'Human-in-the-Loop Controls: Every workflow can be configured with review and approval steps before messages are sent.'
  );

  const headline = isAutomotive
    ? 'Recommended Focus: Automotive Lead Follow-Up & BDC Workflow Support'
    : answers.interestedInVideo === 'yes' && wantsFollowUp
      ? 'Recommended Focus: Automated Customer Follow-Up Paired with AI Video Marketing'
      : wantsFollowUp
        ? 'Recommended Focus: Structured AI Customer Acquisition & Follow-Up'
        : 'Recommended Focus: Practical Business AI Strategy & Marketing Production';

  const summary = `Based on your responses as a ${answers.industry} business (${answers.employeeCount} employees) handling ${answers.monthlyInquiries} monthly inquiries, we identified ${uniqueServices.length} practical starting areas aligned with your stated goal: "${answers.biggestChallenge.trim() || 'improving daily efficiency and customer response consistency'}".`;

  return {
    headline,
    summary,
    priorityFocus,
    recommendedServices: uniqueServices,
    implementationNotes,
    transparencyNote:
      'This preliminary recommendation is generated using transparent, rules-based logic from the answers you provided. It does not estimate financial savings or guarantee specific revenue outcomes. A free consultation is the best way to review your exact systems and scope.',
  };
}
