import React from 'react';

/**
 * Clean architectural diagram illustrating how AI connects customer inquiries,
 * marketing content, automated follow-up, and appointment scheduling with human oversight.
 */
export const HeroWorkflowVisual: React.FC = () => {
  return (
    <div className="relative w-full rounded-2xl bg-[#0B1D36] border border-slate-700/70 p-6 sm:p-8 overflow-hidden">
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148,163,184,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.18) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-slate-700/70">
          <div>
            <p className="text-xs font-medium text-[#00D4FF]">Connected Business Workflow</p>
            <h2 className="font-display text-lg font-bold text-white mt-0.5">
              How AI Connects Inquiries to Booked Appointments
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-400 whitespace-nowrap">
            Human Oversight Enabled
          </span>
        </div>

        {/* Animated SVG Connection Topology */}
        <div className="mt-6">
          <svg
            viewBox="0 0 640 360"
            className="w-full h-auto"
            role="img"
            aria-label="Diagram showing Customer Inquiries and Marketing Video flowing into AI Qualification and Human Approval, then routing to Personalized Follow-Up and Appointment Scheduling"
          >
            {/* Animated Connector Paths */}
            <path
              d="M196 76 C224 76, 220 156, 246 164"
              stroke="#2563EB"
              strokeWidth="2.5"
              fill="none"
              className="animate-signal-flow"
            />
            <path
              d="M196 284 C224 284, 220 204, 246 196"
              stroke="#00D4FF"
              strokeWidth="2.5"
              fill="none"
              className="animate-signal-flow"
            />
            <path
              d="M394 164 C420 156, 416 76, 444 76"
              stroke="#00D4FF"
              strokeWidth="2.5"
              fill="none"
              className="animate-signal-flow"
            />
            <path
              d="M394 196 C420 204, 416 284, 444 284"
              stroke="#2563EB"
              strokeWidth="2.5"
              fill="none"
              className="animate-signal-flow"
            />

            {/* Node 1: Top-Left — Customer Inquiries */}
            <g transform="translate(12, 24)">
              <rect
                width="184"
                height="104"
                rx="12"
                fill="#071426"
                stroke="#334155"
                strokeWidth="1.2"
              />
              <text x="16" y="30" fill="#00D4FF" fontSize="11" fontWeight="600">
                01. Customer Inquiries
              </text>
              <text x="16" y="54" fill="#FFFFFF" fontSize="13.5" fontWeight="700">
                Web, Calls &amp; Messages
              </text>
              <text x="16" y="76" fill="#94A3B8" fontSize="11">
                Captures new requests and
              </text>
              <text x="16" y="91" fill="#94A3B8" fontSize="11">
                missed inquiries cleanly
              </text>
            </g>

            {/* Node 2: Bottom-Left — Marketing & Video */}
            <g transform="translate(12, 232)">
              <rect
                width="184"
                height="104"
                rx="12"
                fill="#071426"
                stroke="#334155"
                strokeWidth="1.2"
              />
              <text x="16" y="30" fill="#00D4FF" fontSize="11" fontWeight="600">
                02. AI Video &amp; Marketing
              </text>
              <text x="16" y="54" fill="#FFFFFF" fontSize="13.5" fontWeight="700">
                Commercials &amp; Social Ads
              </text>
              <text x="16" y="76" fill="#94A3B8" fontSize="11">
                Attracts local &amp; nationwide
              </text>
              <text x="16" y="91" fill="#94A3B8" fontSize="11">
                prospects across platforms
              </text>
            </g>

            {/* Center Hub: AI Coordination + Human Approval */}
            <g transform="translate(246, 114)">
              <g className="animate-gentle-float">
                <rect
                  width="148"
                  height="132"
                  rx="14"
                  fill="#10294B"
                  stroke="#2563EB"
                  strokeWidth="1.8"
                />
                <text
                  x="74"
                  y="34"
                  textAnchor="middle"
                  fill="#00D4FF"
                  fontSize="11"
                  fontWeight="700"
                >
                  AI WORKFLOW HUB
                </text>
                <text
                  x="74"
                  y="58"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="14"
                  fontWeight="700"
                >
                  Lead Qualification
                </text>
                <text
                  x="74"
                  y="78"
                  textAnchor="middle"
                  fill="#CBD5E1"
                  fontSize="11"
                >
                  Hot / Warm / Cold
                </text>
                <line x1="22" y1="92" x2="126" y2="92" stroke="#1E3A5F" strokeWidth="1" />
                <text
                  x="74"
                  y="112"
                  textAnchor="middle"
                  fill="#E2E8F0"
                  fontSize="11"
                  fontWeight="600"
                >
                  Human Approval Gate
                </text>
              </g>
            </g>

            {/* Node 3: Top-Right — Personalized Follow-Up */}
            <g transform="translate(444, 24)">
              <rect
                width="184"
                height="104"
                rx="12"
                fill="#071426"
                stroke="#334155"
                strokeWidth="1.2"
              />
              <text x="16" y="30" fill="#00D4FF" fontSize="11" fontWeight="600">
                03. Smart Follow-Up
              </text>
              <text x="16" y="54" fill="#FFFFFF" fontSize="13.5" fontWeight="700">
                Email, SMS &amp; Call Prep
              </text>
              <text x="16" y="76" fill="#94A3B8" fontSize="11">
                Consent-compliant replies
              </text>
              <text x="16" y="91" fill="#94A3B8" fontSize="11">
                &amp; aged-lead reactivation
              </text>
            </g>

            {/* Node 4: Bottom-Right — Appointment Scheduling */}
            <g transform="translate(444, 232)">
              <rect
                width="184"
                height="104"
                rx="12"
                fill="#071426"
                stroke="#334155"
                strokeWidth="1.2"
              />
              <text x="16" y="30" fill="#00D4FF" fontSize="11" fontWeight="600">
                04. Appointments &amp; CRM
              </text>
              <text x="16" y="54" fill="#FFFFFF" fontSize="13.5" fontWeight="700">
                Confirmed Next Steps
              </text>
              <text x="16" y="76" fill="#94A3B8" fontSize="11">
                Daily opportunity digests
              </text>
              <text x="16" y="91" fill="#94A3B8" fontSize="11">
                &amp; calendar handoff
              </text>
            </g>
          </svg>
        </div>

        {/* Clean factual workflow footer */}
        <div className="mt-4 pt-4 border-t border-slate-700/70 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300">
          <div>
            <span className="text-white font-semibold block">Zero Coding Needed</span>
            Configured &amp; supported for you
          </div>
          <div>
            <span className="text-white font-semibold block">Permission &amp; Consent First</span>
            Aligned with your tools &amp; rules
          </div>
          <div>
            <span className="text-white font-semibold block">Nationwide Support</span>
            Based in Phoenixville, PA
          </div>
        </div>
      </div>
    </div>
  );
};
