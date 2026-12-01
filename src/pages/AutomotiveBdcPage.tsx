import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Info, ShieldCheck } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ConsultationForm } from '../components/ConsultationForm';
import { AUTOMOTIVE_SIMULATION_LEADS } from '../data/automotiveSimData';

const DEALERSHIP_CAPABILITIES = [
  'New lead follow-up across website and internet inquiries',
  'Missed call analysis and priority callback queuing',
  'Unanswered text message identification',
  'Customer communication history analysis',
  'Hot, warm, and cold lead prioritization',
  '30-, 60-, 90-, and 180-day lead reactivation',
  'Personalized customer outreach tailored to vehicle interest',
  'AI telephone follow-up options subject to consent and carrier compliance',
  'Structured showroom and test-drive appointment scheduling',
  'Daily sales opportunity reports for managers and BDC directors',
  'Salesperson approval controls before messages are sent',
];

export const AutomotiveBdcPage: React.FC = () => {
  usePageSeo('/automotive-ai-bdc');
  const [selectedLeadId, setSelectedLeadId] = useState(AUTOMOTIVE_SIMULATION_LEADS[0].id);
  const [simulatedApprovalNote, setSimulatedApprovalNote] = useState<string | null>(null);

  const selectedLead =
    AUTOMOTIVE_SIMULATION_LEADS.find((l) => l.id === selectedLeadId) ||
    AUTOMOTIVE_SIMULATION_LEADS[0];

  const handleSelectLead = (id: string) => {
    setSelectedLeadId(id);
    setSimulatedApprovalNote(null);
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-[#071426] text-white py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            surface="dark"
            items={[
              { label: 'Home', to: '/' },
              { label: 'AI Services', to: '/ai-services' },
              { label: 'Automotive AI BDC' },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold text-[#00D4FF]">
                Automotive Dealership Solution · Available Now
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                AI-Powered BDC and Customer Follow-Up Solutions for Automotive Dealerships
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                Help your dealership analyze existing leads, surface unanswered texts and missed
                calls, reactivate 30- to 180-day prospects, and draft personalized customer outreach
                with salesperson approval controls.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#bdc-simulation"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors"
                >
                  Try the Interactive BDC Simulation
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#dealership-consultation"
                  className="inline-flex items-center px-6 py-3 text-sm font-semibold text-slate-200 border border-slate-600 rounded-lg hover:bg-white/10 transition-colors"
                >
                  Schedule a Dealership Consultation
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-slate-700 bg-slate-900 aspect-[16/10]">
                <img
                  src="/src/assets/images/automotive_dealership_showroom_1796102073730.jpg"
                  alt="Modern sunlit automotive dealership showroom interior"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities & Potential Integrations */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071426]">
              Recover Overlooked Dealership Opportunities Without Disrupting Your Floor
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Dealerships spend substantial marketing budgets generating internet inquiries, phone
              calls, and trade-in leads—yet busy showroom weekends and uneven BDC bandwidth often
              leave active buyers waiting too long or older 30- to 180-day shoppers forgotten.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-slate-700">
              {DEALERSHIP_CAPABILITIES.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 space-y-4">
              <h3 className="font-display text-lg font-bold text-[#071426]">
                Potential Dealership Platform Integrations
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                During dealership scoping, we evaluate potential integration use cases with channels
                your team may already use, including:
              </p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>&mdash; Dealership CRM systems (via authorized API, ADF/XML, or approved feeds)</li>
                <li>&mdash; Facebook Messenger &amp; Marketplace inquiry workflows</li>
                <li>&mdash; Capital One Dealer Navigator &amp; Auto Navigator lead workflows</li>
                <li>&mdash; Dealership phone logs, missed-call exports, and calendar tools</li>
              </ul>
              <div className="flex items-start gap-2.5 pt-4 border-t border-slate-200 text-xs text-slate-600 leading-relaxed">
                <Info className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong>Integration Disclosure:</strong> Third-party platform names listed above
                  describe potential integration use cases only and remain subject to dealership
                  authorization, platform permissions, and technical feasibility. AI Services Near
                  Me does not claim official partnerships, certified integrations, or unrestricted
                  access to any third-party automotive platform.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE SIMULATION (Clearly Labeled Fictional Demonstration) */}
      <section
        id="bdc-simulation"
        aria-labelledby="simulation-heading"
        className="py-20 bg-[#F1F5F9] border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold text-[#2563EB]">
              Interactive Demonstration · Simulation Only (Fictional Customer Records)
            </p>
            <h2
              id="simulation-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-[#071426] mt-2 tracking-tight"
            >
              Preview How an Automotive AI BDC Prioritizes &amp; Drafts Outreach
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Select any fictional dealership customer record below to inspect a simulated Hot, Warm,
              or Cold classification, follow-up recommendation, and personalized salesperson-approved
              draft message. <strong>No real messages are sent</strong>, and this simulation does not
              collect financing or credit information.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left column: Fictional Lead Selector */}
            <div className="lg:col-span-5 space-y-2.5" role="listbox" aria-label="Sample fictional dealership leads">
              {AUTOMOTIVE_SIMULATION_LEADS.map((lead) => {
                const isSelected = lead.id === selectedLead.id;
                return (
                  <button
                    key={lead.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelectLead(lead.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#071426] text-white border-[#071426]'
                        : 'bg-white text-[#071426] border-slate-200 hover:border-[#2563EB]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className={isSelected ? 'text-[#00D4FF] font-semibold' : 'text-[#2563EB] font-semibold'}>
                        {lead.scenarioLabel}
                      </span>
                      <span
                        className={`font-mono tabular-nums ${
                          isSelected ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {lead.daysSinceLastContact === 0
                          ? 'Today'
                          : `${lead.daysSinceLastContact}d ago`}
                      </span>
                    </div>
                    <p className="font-display text-base font-bold mt-1">
                      {lead.fictionalCustomerName}
                    </p>
                    <p className={`text-xs mt-1 ${isSelected ? 'text-slate-300' : 'text-slate-600'}`}>
                      {lead.vehicleInterest} · {lead.channel}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right column: Simulated AI Analysis & Salesperson Approval View */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-200">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Simulation Output · {selectedLead.channel}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#071426] mt-1">
                    {selectedLead.fictionalCustomerName}
                  </h3>
                  <p className="text-sm text-slate-600 mt-0.5">{selectedLead.vehicleInterest}</p>
                </div>

                <div className="text-right">
                  <p className="text-xs text-slate-500">Simulated Classification</p>
                  <p
                    className={`font-display text-lg font-extrabold mt-0.5 ${
                      selectedLead.simulatedClassification === 'Hot'
                        ? 'text-red-700'
                        : selectedLead.simulatedClassification === 'Warm'
                          ? 'text-amber-700'
                          : 'text-slate-600'
                    }`}
                  >
                    {selectedLead.simulatedClassification} Lead
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm">
                <div>
                  <h4 className="font-semibold text-[#071426]">Fictional History Analyzed</h4>
                  <p className="text-slate-600 mt-1 leading-relaxed">
                    {selectedLead.lastInteractionSummary}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
                    <h4 className="text-xs font-semibold text-[#071426]">Classification Rationale</h4>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {selectedLead.classificationReason}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
                    <h4 className="text-xs font-semibold text-[#071426]">
                      Recommended Next Action &amp; Cadence
                    </h4>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {selectedLead.recommendedAction}
                    </p>
                    <p className="text-[11px] font-mono text-slate-500 mt-2">
                      {selectedLead.followUpCadence}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-[#071426]">
                    Simulated Personalized Draft (Held for Salesperson Approval)
                  </h4>
                  <div className="mt-2 p-4 rounded-xl bg-[#071426] text-slate-100 text-sm leading-relaxed">
                    {selectedLead.suggestedMessage}
                  </div>
                </div>

                <div className="pt-2">
                  <h4 className="text-xs font-semibold text-[#071426] flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                    Salesperson Approval Checklist
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
                    {selectedLead.approvalChecklist.map((step) => (
                      <li key={step} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setSimulatedApprovalNote(
                      `Simulation confirmed: In a live dealership deployment, approving this draft for ${selectedLead.fictionalCustomerName} would queue it through your authorized CRM/messaging channel. No real message was sent.`
                    )
                  }
                  className="px-4 py-2.5 text-xs font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors cursor-pointer"
                >
                  Simulate Salesperson Approval
                </button>
                <span className="text-xs text-slate-500">
                  Demonstration only · No live messages dispatched
                </span>
              </div>

              {simulatedApprovalNote && (
                <div
                  role="status"
                  className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900"
                >
                  {simulatedApprovalNote}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Dealership Consultation Form */}
      <section id="dealership-consultation" className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ConsultationForm
            sourcePage="/automotive-ai-bdc"
            defaultIndustry="Automotive Dealership"
            defaultService="Automotive AI BDC Solution"
            heading="Schedule Your Dealership AI BDC Consultation"
            subheading="Discuss your current dealership CRM, lead volume, and follow-up goals with our team."
          />
          <div className="mt-8 text-center">
            <Link
              to="/resources/how-automotive-dealerships-can-use-ai-to-recover-lost-leads"
              className="text-sm font-semibold text-[#2563EB] hover:underline"
            >
              Read our guide: How Automotive Dealerships Can Use AI to Recover Lost Leads &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
