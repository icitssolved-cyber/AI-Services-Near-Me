import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import {
  evaluateBusinessAssessment,
  type AssessmentAnswers,
  type AssessmentRecommendation,
} from '../utils/assessmentRules';

const INDUSTRIES = [
  'Automotive Dealership',
  'Automotive Sales Professional',
  'Real Estate Agent / Broker',
  'General Contractor',
  'Roofing & Home Improvement',
  'Appliance Sales & Repair',
  'Retail Business',
  'Professional Service Provider',
  'E-Commerce Business',
  'Small Business Owner / Other',
];

const EMPLOYEE_SIZES = ['1–5', '6–10', '11–50', '51–200', '200+'];

const LEAD_SOURCES = [
  'Website & online listings',
  'Phone calls & referrals',
  'Social media & paid ads',
  'Walk-ins & showroom traffic',
  'Third-party lead portals',
];

const MONTHLY_INQUIRY_RANGES = ['Under 20', '20–50', '50–150', '150+'];

const FOLLOW_UP_METHODS = [
  'Manual when time permits',
  'Basic email templates only',
  'CRM reminders managed by staff',
  'Dedicated sales or BDC team',
  'Minimal or no structured follow-up',
];

const AUTOMATION_TASKS = [
  'Lead follow-up & reactivation',
  'Customer inquiry responses',
  'Appointment scheduling',
  'Missed call & phone handling',
  'CRM updates & lead sorting',
  'New lead generation',
];

const INITIAL_ANSWERS: AssessmentAnswers = {
  industry: '',
  employeeCount: '',
  leadSource: '',
  monthlyInquiries: '',
  currentFollowUp: '',
  tasksToAutomate: [],
  interestedInVideo: 'exploring',
  biggestChallenge: '',
};

export const BusinessAssessment: React.FC = () => {
  const [answers, setAnswers] = useState<AssessmentAnswers>(INITIAL_ANSWERS);
  const [validationMessage, setValidationMessage] = useState<string | null>(null);
  const [recommendation, setRecommendation] = useState<AssessmentRecommendation | null>(null);

  const toggleTask = (task: string) => {
    setAnswers((prev) => {
      const exists = prev.tasksToAutomate.includes(task);
      return {
        ...prev,
        tasksToAutomate: exists
          ? prev.tasksToAutomate.filter((t) => t !== task)
          : [...prev.tasksToAutomate, task],
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !answers.industry ||
      !answers.employeeCount ||
      !answers.leadSource ||
      !answers.monthlyInquiries ||
      !answers.currentFollowUp
    ) {
      setValidationMessage(
        'Please answer the core business profile questions above to generate your preliminary recommendation.'
      );
      return;
    }

    setValidationMessage(null);
    const result = evaluateBusinessAssessment(answers);
    setRecommendation(result);
  };

  const handleReset = () => {
    setAnswers(INITIAL_ANSWERS);
    setRecommendation(null);
    setValidationMessage(null);
  };

  return (
    <section
      id="ai-business-assessment"
      aria-labelledby="assessment-heading"
      className="py-20 bg-[#F1F5F9] border-y border-slate-200"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[#2563EB] tracking-tight">
            Interactive AI Business Assessment
          </p>
          <h2
            id="assessment-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-[#071426] mt-2 tracking-tight"
          >
            Discover How AI Can Help Your Business
          </h2>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            Answer eight quick questions about how your business operates today. Our transparent
            rules-based assessment matches your responses to practical starting workflows—no
            exaggerated projections or guesswork.
          </p>
        </div>

        {recommendation ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <p className="text-xs font-semibold text-[#2563EB]">
                  Preliminary Rules-Based Assessment Result
                </p>
                <h3 className="font-display text-2xl font-bold text-[#071426] mt-1">
                  {recommendation.headline}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed max-w-2xl">
                  {recommendation.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#071426] border border-slate-200 rounded-lg px-3 py-2 shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Start Over
              </button>
            </div>

            {/* Priority Focus Areas */}
            <div>
              <h4 className="font-display text-base font-bold text-[#071426] mb-3">
                Recommended Priority Focus Areas
              </h4>
              <ul className="space-y-2.5">
                {recommendation.priorityFocus.map((focus, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2
                      className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{focus}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Matched Services */}
            <div>
              <h4 className="font-display text-base font-bold text-[#071426] mb-4">
                Matched AI Services to Discuss
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {recommendation.recommendedServices.map((svc) => (
                  <div
                    key={svc.slug}
                    className="p-5 rounded-xl bg-[#F8FAFC] border border-slate-200 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <p className="text-xs font-medium text-slate-500">{svc.availability}</p>
                      <h5 className="font-display text-base font-bold text-[#071426] mt-1">
                        {svc.title}
                      </h5>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">{svc.rationale}</p>
                    </div>
                    <Link
                      to={svc.slug}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                    >
                      Review Service Details
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Implementation & Transparency Notes */}
            <div className="bg-[#F1F5F9] rounded-xl p-5 space-y-2.5 text-xs text-slate-600 leading-relaxed">
              <p className="font-semibold text-[#071426] text-sm">
                Implementation &amp; Transparency Notes
              </p>
              {recommendation.implementationNotes.map((note, idx) => (
                <p key={idx}>{note}</p>
              ))}
              <p className="pt-2 border-t border-slate-300/70 text-slate-500">
                {recommendation.transparencyNote}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <p className="text-sm text-slate-700 font-medium">
                Ready to review these recommendations with a specialist?
              </p>
              <Link
                to={`/book-consultation?industry=${encodeURIComponent(answers.industry)}&challenge=${encodeURIComponent(answers.biggestChallenge)}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
              >
                Schedule a Free Consultation to Discuss Your Results
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-6"
          >
            {validationMessage && (
              <div
                role="alert"
                className="p-4 rounded-lg bg-amber-50 border border-amber-200 text-sm text-amber-900"
              >
                {validationMessage}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="assess-industry" className="block text-sm font-medium text-[#071426] mb-1.5">
                  1. What industry are you in? <span className="text-red-600">*</span>
                </label>
                <select
                  id="assess-industry"
                  value={answers.industry}
                  onChange={(e) => setAnswers({ ...answers, industry: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                >
                  <option value="">Choose your industry</option>
                  {INDUSTRIES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="assess-employees" className="block text-sm font-medium text-[#071426] mb-1.5">
                  2. How many employees does your business have? <span className="text-red-600">*</span>
                </label>
                <select
                  id="assess-employees"
                  value={answers.employeeCount}
                  onChange={(e) => setAnswers({ ...answers, employeeCount: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                >
                  <option value="">Choose team size</option>
                  {EMPLOYEE_SIZES.map((item) => (
                    <option key={item} value={item}>
                      {item} employees
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="assess-lead-source" className="block text-sm font-medium text-[#071426] mb-1.5">
                  3. How do you currently generate leads? <span className="text-red-600">*</span>
                </label>
                <select
                  id="assess-lead-source"
                  value={answers.leadSource}
                  onChange={(e) => setAnswers({ ...answers, leadSource: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                >
                  <option value="">Choose primary lead source</option>
                  {LEAD_SOURCES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="assess-volume" className="block text-sm font-medium text-[#071426] mb-1.5">
                  4. How many customer inquiries do you receive monthly? <span className="text-red-600">*</span>
                </label>
                <select
                  id="assess-volume"
                  value={answers.monthlyInquiries}
                  onChange={(e) => setAnswers({ ...answers, monthlyInquiries: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                >
                  <option value="">Choose monthly volume</option>
                  {MONTHLY_INQUIRY_RANGES.map((item) => (
                    <option key={item} value={item}>
                      {item} inquiries / month
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="assess-followup" className="block text-sm font-medium text-[#071426] mb-1.5">
                5. How do you currently follow up with customers? <span className="text-red-600">*</span>
              </label>
              <select
                id="assess-followup"
                value={answers.currentFollowUp}
                onChange={(e) => setAnswers({ ...answers, currentFollowUp: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              >
                <option value="">Select current follow-up approach</option>
                {FOLLOW_UP_METHODS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <fieldset>
              <legend className="text-sm font-medium text-[#071426] mb-2">
                6. What tasks would you like to automate?
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {AUTOMATION_TASKS.map((task) => {
                  const selected = answers.tasksToAutomate.includes(task);
                  return (
                    <label
                      key={task}
                      className={`flex items-center gap-2.5 p-3 rounded-lg border text-sm cursor-pointer transition-colors ${
                        selected
                          ? 'border-[#2563EB] bg-[#2563EB]/5 text-[#071426] font-medium'
                          : 'border-slate-200 hover:border-slate-300 text-slate-700'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() => toggleTask(task)}
                        className="rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
                      />
                      <span>{task}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="text-sm font-medium text-[#071426] mb-2">
                7. Are you interested in AI video marketing?
              </legend>
              <div className="flex flex-wrap gap-3">
                {[
                  { value: 'yes', label: 'Yes — actively interested' },
                  { value: 'exploring', label: 'Open to exploring' },
                  { value: 'no', label: 'Not right now' },
                ].map((opt) => (
                  <label
                    key={opt.value}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm cursor-pointer transition-colors ${
                      answers.interestedInVideo === opt.value
                        ? 'border-[#2563EB] bg-[#2563EB]/5 text-[#071426] font-semibold'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <input
                      type="radio"
                      name="interestedInVideo"
                      value={opt.value}
                      checked={answers.interestedInVideo === opt.value}
                      onChange={() =>
                        setAnswers({
                          ...answers,
                          interestedInVideo: opt.value as AssessmentAnswers['interestedInVideo'],
                        })
                      }
                      className="text-[#2563EB] focus:ring-[#2563EB]"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="assess-challenge" className="block text-sm font-medium text-[#071426] mb-1.5">
                8. What is your biggest business challenge right now?
              </label>
              <textarea
                id="assess-challenge"
                rows={3}
                maxLength={500}
                value={answers.biggestChallenge}
                onChange={(e) => setAnswers({ ...answers, biggestChallenge: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                placeholder="Example: Following up consistently on quotes and internet inquiries without adding administrative overhead."
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <p className="text-xs text-slate-500">
                Instant, transparent rules-based guidance. No personal contact information is
                required to view your preliminary recommendation.
              </p>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors whitespace-nowrap cursor-pointer"
              >
                Generate My AI Recommendation
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
