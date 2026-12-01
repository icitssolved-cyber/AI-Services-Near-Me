import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ConsultationForm } from '../components/ConsultationForm';
import { getIndustryBySlug, INDUSTRIES_CATALOG } from '../data/industriesData';
import { useSite } from '../context/SiteContext';

export const IndustriesHubPage: React.FC = () => {
  usePageSeo('/industries');

  return (
    <div>
      <section className="bg-[#071426] text-white py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            surface="dark"
            items={[{ label: 'Home', to: '/' }, { label: 'Industries' }]}
          />
          <div className="max-w-3xl space-y-4">
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
              AI Solutions Tailored to Your Industry
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Every sector handles leads, estimates, appointments, and marketing differently. Select
              your industry to explore practical AI use cases designed around real daily workflows.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {INDUSTRIES_CATALOG.map((industry, idx) => (
            <article
              key={industry.slug}
              className="rounded-xl border border-slate-200 bg-white p-7 hover:border-[#2563EB] transition-colors flex flex-col justify-between gap-5"
            >
              <div>
                <p className="font-mono text-xs text-slate-400 tabular-nums">
                  {String(idx + 1).padStart(2, '0')} · Industry Playbook
                </p>
                <h2 className="font-display text-2xl font-bold text-[#071426] mt-1.5">
                  {industry.name}
                </h2>
                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">{industry.overview}</p>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-slate-100">
                <Link
                  to={`/industries/${industry.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                >
                  Explore AI Use Cases
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                {industry.specialLink && (
                  <Link
                    to={industry.specialLink.to}
                    className="text-sm font-medium text-[#071426] hover:text-[#2563EB]"
                  >
                    {industry.specialLink.label} &rarr;
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export const IndustryDetailPage: React.FC = () => {
  const { slug = '' } = useParams();
  const industry = getIndustryBySlug(slug);
  const { services } = useSite();

  usePageSeo(
    `/industries/${slug}`,
    industry
      ? { title: industry.seoTitle, description: industry.metaDescription }
      : undefined
  );

  if (!industry) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-[#071426]">Industry Not Found</h1>
        <Link to="/industries" className="mt-4 inline-block text-sm font-semibold text-[#2563EB]">
          View All Industries
        </Link>
      </div>
    );
  }

  const matchedServices = industry.recommendedServiceSlugs
    .map((sSlug) => services.find((s) => s.slug === sSlug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <div>
      <section className="bg-[#071426] text-white py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            surface="dark"
            items={[
              { label: 'Home', to: '/' },
              { label: 'Industries', to: '/industries' },
              { label: industry.name },
            ]}
          />
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold text-[#00D4FF]">
              Industry Focus · Nationwide Done-for-You Implementation
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
              {industry.h1}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {industry.overview}
            </p>
            {industry.specialLink && (
              <div className="pt-2">
                <Link
                  to={industry.specialLink.to}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors"
                >
                  {industry.specialLink.label}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#071426]">
              Common Operational Challenges
            </h2>
            <ul className="space-y-3 text-sm text-slate-600 leading-relaxed">
              {industry.challenges.map((c) => (
                <li key={c} className="flex items-start gap-2.5">
                  <span className="text-[#2563EB] font-bold" aria-hidden="true">
                    &mdash;
                  </span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-2xl font-bold text-[#071426]">
              Practical AI Use Cases for {industry.name}
            </h2>
            <div className="space-y-4">
              {industry.aiUseCases.map((uc) => (
                <div
                  key={uc.title}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 space-y-2"
                >
                  <h3 className="font-display text-lg font-bold text-[#071426] flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                    {uc.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{uc.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Services */}
      <section className="py-16 bg-[#F1F5F9] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#071426] mb-6">
            Recommended Services for {industry.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {matchedServices.map((svc) => (
              <Link
                key={svc.slug}
                to={`/${svc.slug}`}
                className="bg-white rounded-xl border border-slate-200 p-6 hover:border-[#2563EB] transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <p className="text-xs text-slate-500">{svc.availabilityLabel}</p>
                  <h3 className="font-display text-lg font-bold text-[#071426] mt-1">
                    {svc.navTitle}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {svc.shortDescription}
                  </p>
                </div>
                <span className="text-sm font-semibold text-[#2563EB]">Explore Service &rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ConsultationForm
            sourcePage={`/industries/${industry.slug}`}
            defaultIndustry={industry.name}
            heading={`Discuss AI Solutions for ${industry.name}`}
            subheading="Tell us about your team and goals—we will outline practical options tailored to your business."
          />
        </div>
      </section>
    </div>
  );
};
