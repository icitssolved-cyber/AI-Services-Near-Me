import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Phone } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';
import { HeroWorkflowVisual } from '../components/HeroWorkflowVisual';
import { BusinessAssessment } from '../components/BusinessAssessment';
import { INDUSTRIES_CATALOG } from '../data/industriesData';
import { useSite } from '../context/SiteContext';

const VALUE_PROPOSITIONS = [
  {
    title: 'Done-for-You AI Solutions',
    description: 'We plan, configure, integrate, and support your AI workflows end to end.',
  },
  {
    title: 'Customized for Your Business',
    description: 'Built around your industry, brand tone, existing tools, and approval preferences.',
  },
  {
    title: 'No Technical Experience Required',
    description: 'Plain-English guidance and simple daily summaries built for everyday business owners.',
  },
  {
    title: 'Nationwide Service',
    description: 'Headquartered in Phoenixville, PA and serving businesses across the United States.',
  },
];

const FOUR_STEP_PROCESS = [
  {
    step: '01',
    title: 'Free Consultation',
    description: 'We learn about your business, challenges, and objectives.',
  },
  {
    step: '02',
    title: 'Customized AI Strategy',
    description: 'We identify opportunities to improve your operations and customer acquisition through AI.',
  },
  {
    step: '03',
    title: 'Implementation',
    description: 'We configure, integrate, and test your customized AI solution.',
  },
  {
    step: '04',
    title: 'Ongoing Support',
    description: 'We help maintain and improve your AI systems as your business grows.',
  },
];

const WHY_CHOOSE_POINTS = [
  {
    title: 'Business-focused AI implementation',
    detail: 'Every workflow starts with a real operational bottleneck—never technology for its own sake.',
  },
  {
    title: 'Personalized automation strategies',
    detail: 'Configured around your actual inquiry channels, sales workflow, and communication standards.',
  },
  {
    title: 'Affordable and scalable solutions',
    detail: 'Start with a single practical capability and expand cleanly as your team sees value.',
  },
  {
    title: 'Reduced repetitive administrative work',
    detail: 'Cut down manual lead sorting, follow-up drafting, and repetitive intake copying.',
  },
  {
    title: 'Improved customer response times',
    detail: 'Help ensure prospective buyers receive prompt, relevant attention when interest is highest.',
  },
  {
    title: 'Human oversight and customization',
    detail: 'Keep approval controls, escalation paths, and clear consent boundaries firmly in place.',
  },
  {
    title: 'Ongoing support',
    detail: 'Continuous tuning and maintenance by our team at IC Solutions Inc. as tools evolve.',
  },
  {
    title: 'Nationwide availability',
    detail: 'Serving local businesses in Pennsylvania and organizations across all 50 states.',
  },
];

export const HomePage: React.FC = () => {
  usePageSeo('/');
  const { verifiedTestimonials, contactConfig } = useSite();

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="bg-[#071426] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-16 lg:pt-20 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-medium text-[#00D4FF] tracking-tight">
                Artificial Intelligence. Real Business Solutions. · Phoenixville, PA &amp; Nationwide
              </p>

              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
                AI Services That Help Your Business Work Smarter, Grow Faster and Acquire More
                Customers
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                Discover how artificial intelligence can help your business automate customer
                follow-up, generate new leads, create professional marketing videos, and streamline
                daily operations.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <Link
                  to="/book-consultation"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
                >
                  Book a Free AI Consultation
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/ai-services"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white border border-slate-600 rounded-lg hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  Explore Our AI Services
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroWorkflowVisual />
            </div>
          </div>

          {/* 4-column Value Propositions Strip cleanly aligned below the hero split */}
          <div className="mt-14 pt-10 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {VALUE_PROPOSITIONS.map((item) => (
              <div key={item.title} className="space-y-1.5">
                <h2 className="font-display text-sm font-bold text-white">{item.title}</h2>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. CORE SERVICES SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#2563EB]">Core Service Offerings</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#071426] mt-2 tracking-tight">
                Practical AI Solutions Ready to Work for Your Business
              </h2>
              <p className="text-base text-slate-600 mt-3 leading-relaxed">
                Start with our two flagship done-for-you offerings—designed to strengthen customer
                communication and elevate your marketing presence without requiring technical staff.
              </p>
            </div>
            <Link
              to="/ai-services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
            >
              View All AI Services
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Core Service 1: AI Customer Acquisition & Follow-Up Agent */}
            <article className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    01 · Available Now · Done-for-You Automation
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#071426] mt-1.5">
                    AI Customer Acquisition &amp; Follow-Up Agent
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                    Turn overlooked leads into new sales opportunities with intelligent AI-powered
                    customer acquisition and follow-up systems.
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#071426] mb-3">
                    Potential capabilities include:
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-700">
                    {[
                      'Customer acquisition',
                      'Lead analysis and qualification',
                      'Automated customer follow-up',
                      'Personalized text messages and emails',
                      'AI telephone follow-up',
                      'Hot, warm, and cold lead classification',
                      'Recovery of neglected customer leads',
                      'Appointment scheduling',
                      'CRM integration',
                      'Daily sales opportunity reports',
                      'Human approval controls',
                    ].map((cap) => (
                      <li key={cap} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed pt-4 border-t border-slate-200">
                  Integrations and automated messaging capabilities depend on platform permissions,
                  customer consent, and your existing technology stack.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/ai-customer-acquisition"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
                >
                  Explore AI Follow-Up Solutions
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/automotive-ai-bdc"
                  className="text-sm font-semibold text-[#071426] hover:text-[#2563EB] transition-colors whitespace-nowrap"
                >
                  Automotive AI BDC &rarr;
                </Link>
              </div>
            </article>

            {/* Core Service 2: AI Video Generation & Marketing */}
            <article className="rounded-2xl border border-slate-200 bg-[#F8FAFC] overflow-hidden flex flex-col justify-between">
              <div>
                <div className="aspect-[16/8] w-full bg-[#071426] overflow-hidden border-b border-slate-200">
                  <img
                    src="/src/assets/images/service_video_studio_1796102072091.jpg"
                    alt="Modern commercial video production and editing workspace for AI business video marketing"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 space-y-6">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      02 · Available Now · Commercial &amp; Social Video
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[#071426] mt-1.5">
                      AI Video Generation &amp; Marketing
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                      Create professional business videos and marketing content using artificial
                      intelligence paired with human brand direction.
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#071426] mb-3">Services include:</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-700">
                      {[
                        'Business commercials',
                        'Social media advertisements',
                        'Product demonstrations',
                        'Promotional videos',
                        'AI-generated spokesperson videos',
                        'Educational videos',
                        'YouTube Shorts',
                        'Instagram Reels',
                        'Facebook and TikTok video content',
                        'Custom animated videos',
                      ].map((svc) => (
                        <li key={svc} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{svc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="px-8 pb-8">
                <Link
                  to="/ai-video-generation"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#071426] rounded-lg hover:bg-[#0F2340] transition-colors whitespace-nowrap"
                >
                  Explore AI Video Services
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. HOW OUR AI SOLUTIONS WORK */}
      <section className="py-20 bg-[#F1F5F9] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#2563EB]">Four-Step Delivery Process</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#071426] mt-2 tracking-tight">
              How Our AI Solutions Work
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              A straightforward, guided process built for business owners who want reliable
              implementation without technical friction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FOUR_STEP_PROCESS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-2xl font-bold text-[#2563EB] tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#071426] mt-4">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex items-center justify-between flex-wrap gap-4">
            <p className="text-sm text-slate-600">
              Want a closer look at timelines, approvals, and integration prerequisites?
            </p>
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
            >
              Read Full Implementation Guide
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. INDUSTRIES WE SERVE */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#2563EB]">Industry Applications</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#071426] mt-2 tracking-tight">
                Industries We Serve
              </h2>
              <p className="text-base text-slate-600 mt-3 leading-relaxed">
                Explore dedicated AI use cases built around the specific sales cycles, customer
                inquiries, and marketing needs of ten core business sectors.
              </p>
            </div>
            <Link
              to="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
            >
              Explore All Industries
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {INDUSTRIES_CATALOG.map((industry) => (
              <Link
                key={industry.slug}
                to={`/industries/${industry.slug}`}
                className="group rounded-xl border border-slate-200 bg-white p-5 hover:border-[#2563EB] hover:bg-[#F8FAFC] transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <h3 className="font-display text-base font-bold text-[#071426] group-hover:text-[#2563EB] transition-colors">
                    {industry.name}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {industry.shortSummary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB]">
                  View AI Use Cases
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE AI SERVICES NEAR ME */}
      <section className="py-20 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-semibold text-[#2563EB]">Our Approach</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#071426] mt-2 tracking-tight">
                  Why Choose AI Services Near Me?
                </h2>
                <p className="text-base text-slate-600 mt-4 leading-relaxed">
                  Operating as a division of IC Solutions Inc. from Phoenixville, Pennsylvania, we
                  focus on grounded, practical implementation—helping everyday business owners adopt
                  artificial intelligence with clarity, human oversight, and honest scope.
                </p>
              </div>

              <div className="rounded-xl overflow-hidden border border-slate-200 bg-white aspect-[4/3]">
                <img
                  src="/src/assets/images/consultation_strategy_office_1796102073685.jpg"
                  alt="Business owners reviewing a customized AI workflow strategy in a bright Pennsylvania office"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_CHOOSE_POINTS.map((point) => (
                <div
                  key={point.title}
                  className="bg-white border border-slate-200 rounded-xl p-5 space-y-2"
                >
                  <h3 className="font-display text-base font-bold text-[#071426]">{point.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{point.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Optional Verified Testimonials Section (renders ONLY when admin adds verified real testimonials) */}
      {verifiedTestimonials.length > 0 && (
        <section className="py-16 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold text-[#2563EB]">Verified Client Feedback</p>
              <h2 className="font-display text-3xl font-bold text-[#071426] mt-2">
                What Business Owners Share
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {verifiedTestimonials.map((item) => (
                <blockquote
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 flex flex-col justify-between gap-5"
                >
                  <p className="text-sm text-slate-700 leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
                  <footer className="text-xs text-slate-500">
                    <span className="font-semibold text-[#071426] block">{item.authorName}</span>
                    <span>
                      {item.role} · {item.companyName}
                    </span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. INTERACTIVE AI BUSINESS ASSESSMENT */}
      <BusinessAssessment />

      {/* 7. FINAL HOMEPAGE CTA */}
      <section className="py-20 bg-[#071426] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Your Business Deserves the Power of Artificial Intelligence.
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Let us help you identify opportunities to automate your business, improve customer
            engagement, and generate more sales opportunities.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              to="/book-consultation"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
            >
              Schedule Your Free AI Consultation
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href={`tel:${contactConfig.phone.replace(/[^0-9+]/g, '')}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-200 border border-slate-600 rounded-lg hover:bg-white/10 transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#00D4FF]" aria-hidden="true" />
              Call {contactConfig.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
