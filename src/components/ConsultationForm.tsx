import React, { useRef, useState } from 'react';
import { CheckCircle2, AlertCircle, CalendarClock } from 'lucide-react';
import { submitPublicLead, type SubmissionConfirmation } from '../lib/firestoreApi';
import { validateLeadPayload, type LeadInput } from '../utils/validation';

const INDUSTRY_OPTIONS = [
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

const SERVICE_OPTIONS = [
  'AI Customer Acquisition & Follow-Up Agent',
  'AI Video Generation & Marketing',
  'Automotive AI BDC Solution',
  'AI Business Automation Services',
  'AI Agents for Business',
  'AI Appointment Booking',
  'AI CRM Automation',
  'AI Consulting & Strategy',
];

const TIME_SLOTS = [
  'Morning (9:00 AM – 12:00 PM ET)',
  'Midday (12:00 PM – 2:30 PM ET)',
  'Afternoon (2:30 PM – 5:00 PM ET)',
  'Early Evening (5:00 PM – 6:30 PM ET)',
  'Flexible / Any Business Hours',
];

interface ConsultationFormProps {
  sourcePage: string;
  leadType?: 'consultation' | 'contact' | 'assessment';
  defaultService?: string;
  defaultIndustry?: string;
  defaultChallenge?: string;
  heading?: string;
  subheading?: string;
}

export const ConsultationForm: React.FC<ConsultationFormProps> = ({
  sourcePage,
  leadType = 'consultation',
  defaultService,
  defaultIndustry = '',
  defaultChallenge = '',
  heading = 'Book Your Free AI Consultation',
  subheading = 'Tell us a little about your business and preferred timing. There is no obligation, and no technical experience is required.',
}) => {
  const formStartRef = useRef<number>(Date.now());
  const [honeypot, setHoneypot] = useState('');

  const [form, setForm] = useState<LeadInput>({
    leadType,
    firstName: '',
    lastName: '',
    companyName: '',
    phone: '',
    email: '',
    website: '',
    industry: defaultIndustry,
    interestedServices: defaultService ? [defaultService] : [],
    primaryChallenge: defaultChallenge,
    preferredContactMethod: 'phone',
    preferredDate: '',
    preferredTime: '',
    additionalInfo: '',
    serviceInquiryConsent: false,
    marketingConsent: false, // Always unchecked by default
    sourcePage,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<SubmissionConfirmation | null>(null);

  const toggleService = (serviceName: string) => {
    setForm((prev) => {
      const exists = prev.interestedServices.includes(serviceName);
      return {
        ...prev,
        interestedServices: exists
          ? prev.interestedServices.filter((s) => s !== serviceName)
          : [...prev.interestedServices, serviceName],
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validation = validateLeadPayload(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const result = await submitPublicLead(form, {
        websiteHoneypot: honeypot,
        formDurationMs: Date.now() - formStartRef.current,
      });
      setConfirmation(result);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'We could not save your request right now. Please try again or call 215-801-4924.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold text-emerald-700">
                Request Saved · Reference {confirmation.code}
              </p>
              <h3 className="font-display text-2xl font-bold text-[#071426] mt-1">
                Thank You — Your Consultation Request Has Been Received
              </h3>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Your inquiry has been securely saved in our lead management system. A team member from
              AI Services Near Me (IC Solutions Inc.) will review your details and reach out using
              your preferred contact method.
            </p>
            <div className="bg-[#F1F5F9] rounded-lg p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
              <div>
                <span className="font-semibold text-[#071426] block">Reference ID</span>
                <span className="font-mono tabular-nums">{confirmation.code}</span>
              </div>
              <div>
                <span className="font-semibold text-[#071426] block">Submitted</span>
                <span className="font-mono tabular-nums">
                  {new Date(confirmation.submittedAtIso).toLocaleString()}
                </span>
              </div>
              <div>
                <span className="font-semibold text-[#071426] block">Appointment Status</span>
                <span>
                  {confirmation.appointmentStatus === 'pending'
                    ? 'Pending Confirmation (our team will confirm availability)'
                    : 'General Inquiry Logged'}
                </span>
              </div>
              <div>
                <span className="font-semibold text-[#071426] block">Promotional Messages</span>
                <span>
                  {confirmation.marketingConsent ? 'Opted in (optional)' : 'Not opted in'}
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-500">
              Need to speak sooner? Call us directly at{' '}
              <a href="tel:2158014924" className="font-semibold text-[#2563EB] hover:underline">
                215-801-4924
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
    >
      <div>
        <h3 className="font-display text-2xl font-bold text-[#071426]">{heading}</h3>
        <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{subheading}</p>
      </div>

      {/* Honeypot field hidden from human visitors */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_fax_hp">Leave this field blank</label>
        <input
          id="company_fax_hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
        >
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      {/* Name & Company */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`firstName-${sourcePage}`} className="block text-sm font-medium text-[#071426] mb-1.5">
            First Name <span className="text-red-600">*</span>
          </label>
          <input
            id={`firstName-${sourcePage}`}
            type="text"
            required
            maxLength={80}
            value={form.firstName}
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB]"
            placeholder="Jordan"
          />
          {errors.firstName && <p className="text-xs text-red-600 mt-1">{errors.firstName}</p>}
        </div>

        <div>
          <label htmlFor={`lastName-${sourcePage}`} className="block text-sm font-medium text-[#071426] mb-1.5">
            Last Name <span className="text-red-600">*</span>
          </label>
          <input
            id={`lastName-${sourcePage}`}
            type="text"
            required
            maxLength={80}
            value={form.lastName}
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB]"
            placeholder="Miller"
          />
          {errors.lastName && <p className="text-xs text-red-600 mt-1">{errors.lastName}</p>}
        </div>

        <div>
          <label htmlFor={`companyName-${sourcePage}`} className="block text-sm font-medium text-[#071426] mb-1.5">
            Company Name
          </label>
          <input
            id={`companyName-${sourcePage}`}
            type="text"
            maxLength={140}
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB]"
            placeholder="Your Business Name"
          />
        </div>

        <div>
          <label htmlFor={`website-${sourcePage}`} className="block text-sm font-medium text-[#071426] mb-1.5">
            Business Website
          </label>
          <input
            id={`website-${sourcePage}`}
            type="url"
            maxLength={240}
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB]"
            placeholder="https://yourbusiness.com"
          />
          {errors.website && <p className="text-xs text-red-600 mt-1">{errors.website}</p>}
        </div>
      </div>

      {/* Contact Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`phone-${sourcePage}`} className="block text-sm font-medium text-[#071426] mb-1.5">
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id={`phone-${sourcePage}`}
            type="tel"
            required
            maxLength={30}
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB]"
            placeholder="(215) 555-0192"
          />
          {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor={`email-${sourcePage}`} className="block text-sm font-medium text-[#071426] mb-1.5">
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id={`email-${sourcePage}`}
            type="email"
            required
            maxLength={160}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB]"
            placeholder="you@yourbusiness.com"
          />
          {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
        </div>
      </div>

      {/* Industry & Preferred Contact */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`industry-${sourcePage}`} className="block text-sm font-medium text-[#071426] mb-1.5">
            Industry <span className="text-red-600">*</span>
          </label>
          <select
            id={`industry-${sourcePage}`}
            required
            value={form.industry}
            onChange={(e) => setForm({ ...form, industry: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB]"
          >
            <option value="">Select your industry</option>
            {INDUSTRY_OPTIONS.map((ind) => (
              <option key={ind} value={ind}>
                {ind}
              </option>
            ))}
          </select>
          {errors.industry && <p className="text-xs text-red-600 mt-1">{errors.industry}</p>}
        </div>

        <div>
          <label htmlFor={`contactMethod-${sourcePage}`} className="block text-sm font-medium text-[#071426] mb-1.5">
            Preferred Contact Method
          </label>
          <select
            id={`contactMethod-${sourcePage}`}
            value={form.preferredContactMethod}
            onChange={(e) =>
              setForm({
                ...form,
                preferredContactMethod: e.target.value as LeadInput['preferredContactMethod'],
              })
            }
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB]"
          >
            <option value="phone">Telephone Call</option>
            <option value="email">Email</option>
            <option value="text">Text Message (SMS)</option>
            <option value="either">Phone or Email</option>
          </select>
        </div>
      </div>

      {/* Interested AI Services */}
      <fieldset>
        <legend className="text-sm font-medium text-[#071426] mb-2">
          Interested AI Services
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {SERVICE_OPTIONS.map((service) => {
            const checked = form.interestedServices.includes(service);
            return (
              <label
                key={service}
                className={`flex items-start gap-2.5 p-2.5 rounded-lg border text-sm cursor-pointer transition-colors ${
                  checked
                    ? 'border-[#2563EB] bg-[#2563EB]/5 text-[#071426] font-medium'
                    : 'border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleService(service)}
                  className="mt-0.5 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
                />
                <span>{service}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Preferred Appointment Date & Time */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`prefDate-${sourcePage}`} className="block text-sm font-medium text-[#071426] mb-1.5">
            Preferred Consultation Date
          </label>
          <input
            id={`prefDate-${sourcePage}`}
            type="date"
            value={form.preferredDate}
            onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB]"
          />
        </div>

        <div>
          <label htmlFor={`prefTime-${sourcePage}`} className="block text-sm font-medium text-[#071426] mb-1.5">
            Preferred Time Window
          </label>
          <select
            id={`prefTime-${sourcePage}`}
            value={form.preferredTime}
            onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB]"
          >
            <option value="">Select preferred time window</option>
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="flex items-start gap-2 text-xs text-slate-500">
        <CalendarClock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
        <span>
          Requested appointment dates and times remain pending until confirmed by our team. Do not
          submit Social Security numbers, driver&apos;s licenses, or financing applications here.
        </span>
      </p>

      {/* Primary Challenge & Additional Notes */}
      <div className="space-y-4">
        <div>
          <label htmlFor={`challenge-${sourcePage}`} className="block text-sm font-medium text-[#071426] mb-1.5">
            Primary Business Challenge
          </label>
          <textarea
            id={`challenge-${sourcePage}`}
            rows={3}
            maxLength={1000}
            value={form.primaryChallenge}
            onChange={(e) => setForm({ ...form, primaryChallenge: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB]"
            placeholder="Example: We miss incoming inquiries while serving customers and want structured follow-up."
          />
        </div>

        <div>
          <label htmlFor={`additional-${sourcePage}`} className="block text-sm font-medium text-[#071426] mb-1.5">
            Additional Information
          </label>
          <textarea
            id={`additional-${sourcePage}`}
            rows={2}
            maxLength={2000}
            value={form.additionalInfo}
            onChange={(e) => setForm({ ...form, additionalInfo: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB]"
            placeholder="Current CRM, software tools, or questions you would like us to prepare for."
          />
        </div>
      </div>

      {/* Separated Service Inquiry Consent vs. Optional Promotional Consent */}
      <div className="space-y-3 pt-2 border-t border-slate-200">
        <label className="flex items-start gap-3 text-xs text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={form.serviceInquiryConsent}
            onChange={(e) => setForm({ ...form, serviceInquiryConsent: e.target.checked })}
            className="mt-0.5 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
          />
          <span>
            <strong className="text-[#071426]">Service Inquiry Consent (Required):</strong> I agree
            that AI Services Near Me (IC Solutions Inc.) may contact me by phone, email, or my
            selected contact method specifically to respond to this consultation inquiry and confirm
            my appointment request.
          </span>
        </label>
        {errors.serviceInquiryConsent && (
          <p className="text-xs text-red-600">{errors.serviceInquiryConsent}</p>
        )}

        <label className="flex items-start gap-3 text-xs text-slate-600 cursor-pointer">
          <input
            type="checkbox"
            checked={form.marketingConsent}
            onChange={(e) => setForm({ ...form, marketingConsent: e.target.checked })}
            className="mt-0.5 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
          />
          <span>
            <strong className="text-[#071426]">
              Optional Promotional Text Messages &amp; Calls:
            </strong>{' '}
            Yes, I also wish to receive occasional promotional updates, new AI product announcements,
            or marketing calls/SMS from AI Services Near Me. Consent is optional and not required to
            book a consultation or purchase services. Message and data rates may apply; reply STOP at
            any time to opt out.
          </span>
        </label>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] disabled:opacity-60 transition-colors cursor-pointer"
      >
        {submitting ? 'Saving Your Request...' : 'Submit Consultation Request'}
      </button>
    </form>
  );
};
