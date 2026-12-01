import React, { useRef, useState } from 'react';
import { Check, CheckCircle2, AlertCircle, Film, PlayCircle } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useSite } from '../context/SiteContext';
import { submitPublicVideoRequest, type SubmissionConfirmation } from '../lib/firestoreApi';
import {
  isValidSafeEmbedUrl,
  validateVideoRequestPayload,
  type VideoRequestInput,
} from '../utils/validation';

const VIDEO_SERVICES_LIST = [
  {
    title: 'AI Commercial Production',
    detail: 'Polished 15-, 30-, and 60-second business commercials for websites and local digital campaigns.',
  },
  {
    title: 'Social Media Advertisements',
    detail: 'Scroll-stopping ad creative formatted cleanly for Facebook, Instagram, and TikTok feeds.',
  },
  {
    title: 'Product Marketing Videos',
    detail: 'Clear visual demonstrations showcasing product features, benefits, and everyday usage.',
  },
  {
    title: 'AI Spokesperson Videos',
    detail: 'Natural on-screen presenters delivering your approved script without needing to step in front of a camera.',
  },
  {
    title: 'Business Promotional Videos',
    detail: 'Brand introductions, seasonal offers, and local awareness videos tailored to your market.',
  },
  {
    title: 'Animated Educational Videos',
    detail: 'Clean motion explainers that clarify complex services and answer common buyer questions.',
  },
  {
    title: 'Short-Form Video Content',
    detail: 'Vertical YouTube Shorts, Instagram Reels, and TikTok clips built for repeatable publishing.',
  },
];

const PORTFOLIO_PLACEHOLDER_SLOTS = [
  {
    title: 'Business Commercial Showcase',
    category: 'Business Commercial · 30s',
    description:
      'Placeholder slot — Administrators can upload or embed published commercial video examples via the /admin dashboard.',
  },
  {
    title: 'AI Spokesperson & Explainer Example',
    category: 'AI Spokesperson · 45s',
    description:
      'Placeholder slot — Actual client or studio demonstration video will appear here once published in /admin.',
  },
  {
    title: 'Short-Form Social Media Reel Example',
    category: 'Reels / Shorts / TikTok · 20s',
    description:
      'Placeholder slot — Vertical social advertisement examples can be embedded cleanly by an administrator.',
  },
];

export const VideoGenerationPage: React.FC = () => {
  usePageSeo('/ai-video-generation');
  const { portfolioVideos } = useSite();

  const formStartRef = useRef<number>(Date.now());
  const [honeypot, setHoneypot] = useState('');

  const [form, setForm] = useState<VideoRequestInput>({
    customerName: '',
    businessName: '',
    email: '',
    phone: '',
    website: '',
    videoType: '',
    videoDuration: '',
    targetAudience: '',
    preferredPlatform: '',
    projectDescription: '',
    desiredCompletionDate: '',
    referenceMaterial: '',
    serviceInquiryConsent: false,
    marketingConsent: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<SubmissionConfirmation | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validation = validateVideoRequestPayload(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const res = await submitPublicVideoRequest(form, {
        websiteHoneypot: honeypot,
        formDurationMs: Date.now() - formStartRef.current,
      });
      setConfirmation(res);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to save your video project request right now. Please try again or call 215-801-4924.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#071426] text-white py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            surface="dark"
            items={[
              { label: 'Home', to: '/' },
              { label: 'AI Services', to: '/ai-services' },
              { label: 'AI Video Generation' },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold text-[#00D4FF]">
                Available Now · AI Video Production &amp; Marketing
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                AI Video Generation &amp; Business Marketing Production
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                Produce crisp commercials, social media advertisements, product demonstrations, AI
                spokesperson videos, and short-form Reels, Shorts, and TikTok content—guided by
                human scripting and brand review.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#video-request-form"
                  className="inline-flex items-center px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors"
                >
                  Request a Video Project Quote
                </a>
                <a
                  href="#video-portfolio"
                  className="inline-flex items-center px-6 py-3 text-sm font-semibold text-slate-200 border border-slate-600 rounded-lg hover:bg-white/10 transition-colors"
                >
                  View Portfolio Section
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-slate-700 aspect-[16/10]">
                <img
                  src="/src/assets/images/service_video_studio_1796102072091.jpg"
                  alt="AI Video Generation and editing workstation at AI Services Near Me"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-3xl font-bold text-[#071426]">
              AI Video Services We Produce
            </h2>
            <p className="text-base text-slate-600 mt-2 leading-relaxed">
              Every project includes script approval, visual style alignment, and platform-ready
              exports for your website and social channels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VIDEO_SERVICES_LIST.map((item) => (
              <div key={item.title} className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6">
                <h3 className="font-display text-lg font-bold text-[#071426] flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Portfolio Section (Admin-Managed Embeds or Clearly Labeled Placeholders) */}
      <section id="video-portfolio" className="py-16 bg-[#F1F5F9] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#2563EB]">Video Portfolio</p>
            <h2 className="font-display text-3xl font-bold text-[#071426] mt-1">
              Featured AI Video Examples
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
              {portfolioVideos.length > 0
                ? 'Explore published AI video samples managed by our production team.'
                : 'Portfolio samples are currently being prepared. Below are clearly labeled preview slots until administrators publish portfolio embeds from the dashboard.'}
            </p>
          </div>

          {portfolioVideos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {portfolioVideos.map((vid) => (
                <article
                  key={vid.id}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
                >
                  <div className="aspect-video bg-[#071426] relative">
                    {isValidSafeEmbedUrl(vid.embedUrl) ? (
                      <iframe
                        src={vid.embedUrl}
                        title={vid.title}
                        className="w-full h-full"
                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-slate-300 p-6 text-center">
                        <PlayCircle className="w-10 h-10 text-[#00D4FF] mb-2" aria-hidden="true" />
                        <p className="text-xs">Video preview configured by administrator</p>
                      </div>
                    )}
                  </div>
                  <div className="p-5 space-y-1.5">
                    <p className="text-xs text-slate-500">
                      {vid.category}
                      {vid.duration ? ` · ${vid.duration}` : ''}
                    </p>
                    <h3 className="font-display text-base font-bold text-[#071426]">{vid.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{vid.description}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PORTFOLIO_PLACEHOLDER_SLOTS.map((slot) => (
                <div
                  key={slot.title}
                  className="bg-white border border-dashed border-slate-300 rounded-xl overflow-hidden flex flex-col"
                >
                  <div className="aspect-video bg-[#071426] flex flex-col items-center justify-center p-6 text-center">
                    <Film className="w-9 h-9 text-[#00D4FF] mb-3" aria-hidden="true" />
                    <p className="text-xs font-semibold text-white">
                      Portfolio Video Placeholder
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Ready for admin embed upload
                    </p>
                  </div>
                  <div className="p-5 space-y-1.5">
                    <p className="text-xs text-slate-500">{slot.category}</p>
                    <h3 className="font-display text-base font-bold text-[#071426]">{slot.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{slot.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Video Project Request Form */}
      <section id="video-request-form" className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {confirmation ? (
            <div
              role="status"
              aria-live="polite"
              className="bg-white border border-slate-200 rounded-xl p-8 space-y-4"
            >
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-emerald-700">
                    Video Project Request Saved · Reference {confirmation.code}
                  </p>
                  <h2 className="font-display text-2xl font-bold text-[#071426]">
                    Thank You — Your AI Video Project Brief Has Been Submitted
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Your video project request has been securely recorded in our system. Our team
                    will review your target audience, format, and desired completion timeline and
                    follow up with next steps and a tailored quote.
                  </p>
                  <div className="bg-[#F1F5F9] rounded-lg p-4 text-xs text-slate-700 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <span className="font-semibold text-[#071426] block">Project Reference</span>
                      <span className="font-mono tabular-nums">{confirmation.code}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#071426] block">Recorded At</span>
                      <span className="font-mono tabular-nums">
                        {new Date(confirmation.submittedAtIso).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6"
            >
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071426]">
                  Request an AI Video Production Project
                </h2>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  Share your project specifications below. Your submission is saved securely and
                  reviewed by our team before any pricing or production starts.
                </p>
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="video_hp">Leave blank</label>
                <input
                  id="video_hp"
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="vid-customerName" className="block text-sm font-medium text-[#071426] mb-1.5">
                    Customer Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="vid-customerName"
                    type="text"
                    required
                    maxLength={120}
                    value={form.customerName}
                    onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                    placeholder="Alex Rivera"
                  />
                  {errors.customerName && <p className="text-xs text-red-600 mt-1">{errors.customerName}</p>}
                </div>

                <div>
                  <label htmlFor="vid-businessName" className="block text-sm font-medium text-[#071426] mb-1.5">
                    Business Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="vid-businessName"
                    type="text"
                    required
                    maxLength={140}
                    value={form.businessName}
                    onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                    placeholder="Your Business Name"
                  />
                  {errors.businessName && <p className="text-xs text-red-600 mt-1">{errors.businessName}</p>}
                </div>

                <div>
                  <label htmlFor="vid-email" className="block text-sm font-medium text-[#071426] mb-1.5">
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="vid-email"
                    type="email"
                    required
                    maxLength={160}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                    placeholder="you@business.com"
                  />
                  {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="vid-phone" className="block text-sm font-medium text-[#071426] mb-1.5">
                    Phone Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="vid-phone"
                    type="tel"
                    required
                    maxLength={30}
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                    placeholder="(215) 555-0148"
                  />
                  {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="vid-website" className="block text-sm font-medium text-[#071426] mb-1.5">
                    Website
                  </label>
                  <input
                    id="vid-website"
                    type="url"
                    maxLength={240}
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                    placeholder="https://yourbusiness.com"
                  />
                  {errors.website && <p className="text-xs text-red-600 mt-1">{errors.website}</p>}
                </div>

                <div>
                  <label htmlFor="vid-type" className="block text-sm font-medium text-[#071426] mb-1.5">
                    Type of Video <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="vid-type"
                    value={form.videoType}
                    onChange={(e) => setForm({ ...form, videoType: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  >
                    <option value="">Select video type</option>
                    <option value="Business Commercial">Business Commercial</option>
                    <option value="Social Media Advertisement">Social Media Advertisement</option>
                    <option value="Product Demonstration">Product Demonstration</option>
                    <option value="AI Spokesperson Video">AI Spokesperson Video</option>
                    <option value="Business Promotional Video">Business Promotional Video</option>
                    <option value="Animated Educational Video">Animated Educational Video</option>
                    <option value="Short-Form Series (Reels / Shorts / TikTok)">
                      Short-Form Series (Reels / Shorts / TikTok)
                    </option>
                  </select>
                  {errors.videoType && <p className="text-xs text-red-600 mt-1">{errors.videoType}</p>}
                </div>

                <div>
                  <label htmlFor="vid-duration" className="block text-sm font-medium text-[#071426] mb-1.5">
                    Video Duration <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="vid-duration"
                    value={form.videoDuration}
                    onChange={(e) => setForm({ ...form, videoDuration: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  >
                    <option value="">Select approximate duration</option>
                    <option value="15 seconds">15 seconds</option>
                    <option value="30 seconds">30 seconds</option>
                    <option value="60 seconds">60 seconds</option>
                    <option value="90–120 seconds">90–120 seconds</option>
                    <option value="Multiple short clips">Multiple short clips</option>
                  </select>
                  {errors.videoDuration && <p className="text-xs text-red-600 mt-1">{errors.videoDuration}</p>}
                </div>

                <div>
                  <label htmlFor="vid-platform" className="block text-sm font-medium text-[#071426] mb-1.5">
                    Preferred Social Media Platform <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="vid-platform"
                    value={form.preferredPlatform}
                    onChange={(e) => setForm({ ...form, preferredPlatform: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  >
                    <option value="">Select primary platform</option>
                    <option value="Website & YouTube (16:9)">Website &amp; YouTube (16:9)</option>
                    <option value="YouTube Shorts (9:16)">YouTube Shorts (9:16)</option>
                    <option value="Instagram Reels (9:16)">Instagram Reels (9:16)</option>
                    <option value="Facebook Video & Ads">Facebook Video &amp; Ads</option>
                    <option value="TikTok (9:16)">TikTok (9:16)</option>
                    <option value="Multi-Platform Package">Multi-Platform Package</option>
                  </select>
                  {errors.preferredPlatform && (
                    <p className="text-xs text-red-600 mt-1">{errors.preferredPlatform}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="vid-audience" className="block text-sm font-medium text-[#071426] mb-1.5">
                    Target Audience <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="vid-audience"
                    type="text"
                    required
                    maxLength={300}
                    value={form.targetAudience}
                    onChange={(e) => setForm({ ...form, targetAudience: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                    placeholder="e.g., Local homeowners in Southeastern PA"
                  />
                  {errors.targetAudience && <p className="text-xs text-red-600 mt-1">{errors.targetAudience}</p>}
                </div>

                <div>
                  <label htmlFor="vid-date" className="block text-sm font-medium text-[#071426] mb-1.5">
                    Desired Completion Date
                  </label>
                  <input
                    id="vid-date"
                    type="date"
                    value={form.desiredCompletionDate}
                    onChange={(e) => setForm({ ...form, desiredCompletionDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="vid-description" className="block text-sm font-medium text-[#071426] mb-1.5">
                  Project Description <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="vid-description"
                  rows={4}
                  required
                  maxLength={3000}
                  value={form.projectDescription}
                  onChange={(e) => setForm({ ...form, projectDescription: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  placeholder="Describe the key message, product or service you want highlighted, call to action, and visual tone."
                />
                {errors.projectDescription && (
                  <p className="text-xs text-red-600 mt-1">{errors.projectDescription}</p>
                )}
              </div>

              <div>
                <label htmlFor="vid-reference" className="block text-sm font-medium text-[#071426] mb-1.5">
                  Optional Reference Material (URLs, Brand Guidelines, or Notes)
                </label>
                <input
                  id="vid-reference"
                  type="text"
                  maxLength={500}
                  value={form.referenceMaterial}
                  onChange={(e) => setForm({ ...form, referenceMaterial: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  placeholder="Link to logo folder, inspiration videos, or script notes"
                />
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-200">
                <label className="flex items-start gap-3 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.serviceInquiryConsent}
                    onChange={(e) => setForm({ ...form, serviceInquiryConsent: e.target.checked })}
                    className="mt-0.5 rounded border-slate-300 text-[#2563EB]"
                  />
                  <span>
                    <strong className="text-[#071426]">Project Inquiry Consent (Required):</strong>{' '}
                    AI Services Near Me may contact me regarding this video project request.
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
                    className="mt-0.5 rounded border-slate-300 text-[#2563EB]"
                  />
                  <span>
                    <strong className="text-[#071426]">Optional Promotional Updates:</strong> I would
                    like to receive occasional promotional updates about AI video and automation
                    services. Optional and not required.
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {submitting ? 'Saving Video Request...' : 'Submit Video Project Request'}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
