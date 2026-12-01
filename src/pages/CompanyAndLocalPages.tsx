import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, MapPin, Phone, Mail, Clock, Building2, AlertTriangle } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BrandLogo } from '../components/BrandLogo';
import { ConsultationForm } from '../components/ConsultationForm';
import { useSite } from '../context/SiteContext';
import type { LegalDocumentDraft } from '../data/marketplaceData';

export const AboutPage: React.FC = () => {
  usePageSeo('/about');
  const { contactConfig } = useSite();

  return (
    <div>
      <section className="bg-[#071426] text-white py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            surface="dark"
            items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
          />
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold text-[#00D4FF]">
              A Division of {contactConfig.parentCompany} · {contactConfig.headquarters}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
              Making Practical Artificial Intelligence Accessible for Everyday Business Owners
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              AI Services Near Me helps small and medium-sized businesses across the United States
              leverage artificial intelligence to acquire customers, automate repetitive tasks,
              improve communication, and create professional marketing content.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-3xl font-bold text-[#071426]">Our Mission</h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Most small business owners know artificial intelligence is changing how companies
              market and communicate—yet they rarely have time to experiment with dozens of complex
              tools or hire full-time engineers.
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              Operating as a division of <strong>{contactConfig.parentCompany}</strong> out of{' '}
              <strong>{contactConfig.headquarters}</strong>, AI Services Near Me delivers done-for-you
              AI products, automation services, consulting, and marketing production so business
              owners do not need programming or technical experience to benefit from modern AI.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
              {[
                {
                  title: 'Plain-English Guidance',
                  detail: 'Clear recommendations grounded in your actual daily workflows.',
                },
                {
                  title: 'Human Oversight Built In',
                  detail: 'Approval controls and consent compliance come before automation.',
                },
                {
                  title: 'Honest Scope & Pricing',
                  detail: 'Transparent proposals without exaggerated claims or fabricated metrics.',
                },
                {
                  title: 'Nationwide Reach',
                  detail: 'Supporting local Pennsylvania businesses and companies nationwide.',
                },
              ].map((item) => (
                <div key={item.title} className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
                  <h3 className="font-display text-sm font-bold text-[#071426]">{item.title}</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center gap-6">
            <div className="w-full rounded-2xl border border-slate-200 bg-[#F8FAFC] p-10 flex items-center justify-center">
              <BrandLogo variant="stacked" surface="light" />
            </div>
            <div className="w-full rounded-xl overflow-hidden border border-slate-200 aspect-[4/3]">
              <img
                src="/src/assets/images/consultation_strategy_office_1796102073685.jpg"
                alt="AI Services Near Me consultation discussion in Pennsylvania"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F1F5F9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="font-display text-3xl font-bold text-[#071426]">
            Ready to Explore Practical AI for Your Business?
          </h2>
          <p className="text-base text-slate-600">
            Book a free consultation or call us at{' '}
            <a
              href={`tel:${contactConfig.phone.replace(/[^0-9+]/g, '')}`}
              className="font-semibold text-[#2563EB] hover:underline"
            >
              {contactConfig.phone}
            </a>
            .
          </p>
          <Link
            to="/book-consultation"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors"
          >
            Book a Free AI Consultation
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  usePageSeo('/contact');
  const { contactConfig } = useSite();
  const phoneDigits = contactConfig.phone.replace(/[^0-9+]/g, '') || '2158014924';

  const configuredSocials = [
    { label: 'LinkedIn', url: contactConfig.linkedinUrl },
    { label: 'Facebook', url: contactConfig.facebookUrl },
    { label: 'Instagram', url: contactConfig.instagramUrl },
    { label: 'YouTube', url: contactConfig.youtubeUrl },
  ].filter((s) => Boolean(s.url && s.url.startsWith('https://')));

  return (
    <div>
      <section className="bg-[#071426] text-white py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            surface="dark"
            items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
          />
          <div className="max-w-3xl space-y-4">
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
              Contact AI Services Near Me
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Reach out by telephone or submit the form below to discuss AI automation, customer
              follow-up systems, Automotive AI BDC workflows, or AI video marketing.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 space-y-5">
              <h2 className="font-display text-xl font-bold text-[#071426]">Company Details</h2>

              <div className="space-y-4 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <Building2 className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#071426]">AI Services Near Me</p>
                    <p className="text-xs text-slate-500">
                      A division of {contactConfig.parentCompany}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-500">Telephone</p>
                    <a
                      href={`tel:${phoneDigits}`}
                      className="font-semibold text-[#071426] hover:text-[#2563EB] tabular-nums"
                    >
                      {contactConfig.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-500">Headquarters &amp; Service Area</p>
                    <p className="font-medium text-[#071426]">{contactConfig.headquarters}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{contactConfig.serviceArea}</p>
                    {contactConfig.streetAddress && (
                      <p className="text-xs text-slate-600 mt-1">{contactConfig.streetAddress}</p>
                    )}
                  </div>
                </div>

                {contactConfig.businessEmail && (
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-slate-500">Email</p>
                      <a
                        href={`mailto:${contactConfig.businessEmail}`}
                        className="font-medium text-[#2563EB] hover:underline"
                      >
                        {contactConfig.businessEmail}
                      </a>
                    </div>
                  </div>
                )}

                {contactConfig.businessHours && (
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-slate-500">Business Hours</p>
                      <p className="text-slate-700">{contactConfig.businessHours}</p>
                    </div>
                  </div>
                )}
              </div>

              {configuredSocials.length > 0 && (
                <div className="pt-4 border-t border-slate-200">
                  <p className="text-xs font-semibold text-[#071426] mb-2">Social Channels</p>
                  <div className="flex flex-wrap gap-3 text-xs font-semibold text-[#2563EB]">
                    {configuredSocials.map((s) => (
                      <a
                        key={s.label}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-8">
            <ConsultationForm
              sourcePage="/contact"
              leadType="contact"
              heading="Send Us a Message or Request a Callback"
              subheading="Complete the form below and our team will respond using your preferred contact method."
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export const BookConsultationPage: React.FC = () => {
  usePageSeo('/book-consultation');
  const [params] = useSearchParams();
  const defaultIndustry = params.get('industry') || '';
  const defaultService = params.get('service') || undefined;
  const defaultChallenge = params.get('challenge') || '';

  return (
    <div>
      <section className="bg-[#071426] text-white py-14 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            surface="dark"
            items={[{ label: 'Home', to: '/' }, { label: 'Book a Free AI Consultation' }]}
          />
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
            Book a Free AI Consultation
          </h1>
          <p className="text-base sm:text-lg text-slate-300 mt-3 leading-relaxed">
            Tell us about your business and what you would like to streamline. Requested dates and
            times remain pending until confirmed by our team.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F1F5F9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ConsultationForm
            sourcePage="/book-consultation"
            leadType="consultation"
            defaultIndustry={defaultIndustry}
            defaultService={defaultService}
            defaultChallenge={defaultChallenge}
          />
        </div>
      </section>
    </div>
  );
};

export const LocalServiceAreaPage: React.FC<{ region: 'pennsylvania' | 'phoenixville' }> = ({
  region,
}) => {
  const isPhoenixville = region === 'phoenixville';
  const path = isPhoenixville ? '/ai-services-phoenixville' : '/ai-automation-pennsylvania';
  usePageSeo(path);

  return (
    <div>
      <section className="bg-[#071426] text-white py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            surface="dark"
            items={[
              { label: 'Home', to: '/' },
              {
                label: isPhoenixville
                  ? 'AI Services Phoenixville, PA'
                  : 'AI Automation Pennsylvania & Philadelphia',
              },
            ]}
          />
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold text-[#00D4FF]">
              Headquartered in Phoenixville, PA · Serving Businesses Nationwide
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
              {isPhoenixville
                ? 'AI Services in Phoenixville & Chester County, Pennsylvania'
                : 'AI Automation Services Across Pennsylvania & Greater Philadelphia'}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {isPhoenixville
                ? 'AI Services Near Me (a division of IC Solutions Inc.) is headquartered right here in Phoenixville, PA—helping Chester County, Main Line, and Greater Philadelphia business owners implement practical AI customer follow-up, automation, and video marketing.'
                : 'From our headquarters in Phoenixville, Pennsylvania, we partner with dealerships, contractors, retailers, real estate professionals, and small business owners across Philadelphia, Southeastern PA, statewide Pennsylvania, and nationwide.'}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'AI Customer Acquisition & Follow-Up',
                to: '/ai-customer-acquisition',
                desc: 'Prompt lead qualification, hot/warm/cold sorting, and human-approved customer outreach.',
              },
              {
                title: 'Automotive AI BDC Solutions',
                to: '/automotive-ai-bdc',
                desc: 'Supporting Pennsylvania and nationwide dealerships with missed-call review and 30- to 180-day reactivation.',
              },
              {
                title: 'AI Video Generation & Marketing',
                to: '/ai-video-generation',
                desc: 'Commercials, Reels, YouTube Shorts, and spokesperson videos tailored to local markets.',
              },
            ].map((card) => (
              <Link
                key={card.to}
                to={card.to}
                className="rounded-xl border border-slate-200 p-6 hover:border-[#2563EB] transition-colors space-y-2"
              >
                <h2 className="font-display text-lg font-bold text-[#071426]">{card.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
                <span className="inline-block text-xs font-semibold text-[#2563EB] pt-1">
                  Learn More &rarr;
                </span>
              </Link>
            ))}
          </div>

          <ConsultationForm
            sourcePage={path}
            heading={
              isPhoenixville
                ? 'Schedule a Free Consultation with Our Phoenixville Team'
                : 'Schedule Your Pennsylvania & Nationwide AI Consultation'
            }
          />
        </div>
      </section>
    </div>
  );
};

export const LegalDocumentPage: React.FC<{
  docKey: 'privacyPolicy' | 'termsConditions' | 'accessibility' | 'communicationPreferences';
  path: string;
}> = ({ docKey, path }) => {
  const { legalDocs } = useSite();
  const docItem: LegalDocumentDraft = legalDocs[docKey];

  usePageSeo(path, { title: `${docItem.title} | AI Services Near Me` });

  const blocks = docItem.body.split('\n\n').filter(Boolean);

  return (
    <div>
      <section className="bg-[#071426] text-white py-14 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            surface="dark"
            items={[{ label: 'Home', to: '/' }, { label: docItem.title }]}
          />
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            {docItem.title}
          </h1>
          <p className="text-xs text-slate-300 mt-2 font-mono tabular-nums">
            Last Updated: {docItem.lastUpdated} · Status:{' '}
            {docItem.status === 'published' ? 'Published' : 'Editable Draft — Pending Owner Review'}
          </p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {docItem.status !== 'published' && (
            <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-950">
              <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong>Editable Legal Draft:</strong> This page is a preliminary draft requiring
                business owner and legal review. Authorized administrators can edit and publish the
                final version inside the <code>/admin</code> dashboard.
              </p>
            </div>
          )}

          {blocks.map((block, idx) => {
            if (block.startsWith('## ')) {
              return (
                <h2 key={idx} className="font-display text-xl font-bold text-[#071426] pt-3">
                  {block.replace('## ', '')}
                </h2>
              );
            }
            if (block.includes('\n- ') || block.startsWith('- ')) {
              const lines = block.split('\n');
              const intro = lines[0].startsWith('- ') ? null : lines[0];
              const bullets = lines.filter((l) => l.startsWith('- ')).map((l) => l.slice(2));
              return (
                <div key={idx} className="space-y-2.5">
                  {intro && <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{intro}</p>}
                  <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base text-slate-700 leading-relaxed">
                    {bullets.map((b, bIdx) => (
                      <li key={bIdx}>{b.replace(/\*\*/g, '')}</li>
                    ))}
                  </ul>
                </div>
              );
            }
            return (
              <p key={idx} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {block}
              </p>
            );
          })}
        </div>
      </section>
    </div>
  );
};
