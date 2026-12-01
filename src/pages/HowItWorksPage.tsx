import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { HeroWorkflowVisual } from '../components/HeroWorkflowVisual';

const DETAILED_STEPS = [
  {
    number: '01',
    title: 'Free Consultation',
    summary: 'We learn about your business, challenges, and objectives.',
    details: [
      'Review how customer inquiries, phone calls, and leads currently reach your team.',
      'Identify where repetitive administrative work or slow follow-up creates friction.',
      'Confirm your existing tools (website, CRM, calendar, messaging channels) with zero sales pressure.',
    ],
  },
  {
    number: '02',
    title: 'Customized AI Strategy',
    summary: 'We identify opportunities to improve your operations and customer acquisition through AI.',
    details: [
      'Recommend one or two practical starting workflows matched to your team size and budget.',
      'Define exact human-approval gates, brand tone guidelines, and consent compliance rules.',
      'Provide a clear written proposal stating scope, prerequisites, and transparent pricing.',
    ],
  },
  {
    number: '03',
    title: 'Implementation',
    summary: 'We configure, integrate, and test your customized AI solution.',
    details: [
      'Build and connect authorized integrations without disrupting your day-to-day operations.',
      'Run structured test scenarios covering edge cases, opt-outs, and human escalation.',
      'Walk your team through daily opportunity reports and approval controls in plain English.',
    ],
  },
  {
    number: '04',
    title: 'Ongoing Support',
    summary: 'We help maintain and improve your AI systems as your business grows.',
    details: [
      'Monitor workflow health and refine messaging based on actual customer interactions.',
      'Adjust prompts, qualification rules, or video marketing schedules as seasons change.',
      'Add new capabilities cleanly over time when your team is ready to expand.',
    ],
  },
];

export const HowItWorksPage: React.FC = () => {
  usePageSeo('/how-it-works');

  return (
    <div>
      <section className="bg-[#071426] text-white py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            surface="dark"
            items={[{ label: 'Home', to: '/' }, { label: 'How It Works' }]}
          />
          <div className="max-w-3xl space-y-4">
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
              How Our Done-for-You AI Solutions Work
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              You do not need programmers or an internal IT team to implement artificial
              intelligence. We handle the planning, setup, testing, and ongoing support while you
              keep full control of your customer relationships.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {DETAILED_STEPS.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6"
            >
              <div className="md:col-span-4 space-y-2">
                <span className="font-mono text-3xl font-bold text-[#2563EB] tabular-nums">
                  {step.number}
                </span>
                <h2 className="font-display text-2xl font-bold text-[#071426]">{step.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{step.summary}</p>
              </div>
              <div className="md:col-span-8">
                <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                  {step.details.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-[#F1F5F9] border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-[#071426]">
              Connected Workflow Architecture with Human Oversight
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
              Every system we design prioritizes customer consent, clear platform permissions, and
              human-in-the-loop review checkpoints.
            </p>
          </div>
          <HeroWorkflowVisual />
          <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm font-medium text-[#071426]">
              Ready to walk through your current workflow with our team?
            </p>
            <Link
              to="/book-consultation"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors"
            >
              Book a Free AI Consultation
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
