import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Info } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ConsultationForm } from '../components/ConsultationForm';
import { useSite } from '../context/SiteContext';
import { getServiceBySlug } from '../data/servicesData';

export const ServiceDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { services } = useSite();
  const service = services.find((s) => s.slug === slug) || getServiceBySlug(slug);

  usePageSeo(`/${slug}`, service ? { title: service.seoTitle, description: service.metaDescription } : undefined);

  if (!service) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-[#071426]">Service Not Found</h1>
        <Link to="/ai-services" className="mt-6 inline-block text-sm font-semibold text-[#2563EB]">
          Return to AI Services
        </Link>
      </div>
    );
  }

  const relatedServices = service.relatedSlugs
    .map((relSlug) => services.find((s) => s.slug === relSlug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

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
              { label: service.navTitle },
            ]}
          />
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold text-[#00D4FF]">
              {service.availabilityLabel} · Serving Businesses Nationwide
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {service.h1}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {service.shortDescription}
            </p>
            <div className="pt-3 flex flex-wrap gap-3">
              <a
                href="#service-consultation"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors"
              >
                Book a Free AI Consultation
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                to="/pricing"
                className="inline-flex items-center px-6 py-3 text-sm font-semibold text-slate-200 border border-slate-600 rounded-lg hover:bg-white/10 transition-colors"
              >
                Explore Service Tiers
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Compliance Disclosure */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071426]">
              Service Overview
            </h2>
            {service.overview.map((para, idx) => (
              <p key={idx} className="text-base text-slate-600 leading-relaxed">
                {para}
              </p>
            ))}

            {service.complianceNote && (
              <div className="flex items-start gap-3 p-4 rounded-xl bg-[#F1F5F9] border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <Info className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{service.complianceNote}</span>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#071426]">
              Key Features &amp; Capabilities
            </h3>
            <ul className="space-y-3 text-sm text-slate-700">
              {service.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Problems Addressed & Business Benefits */}
      <section className="py-16 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-slate-200 rounded-xl p-8 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#071426]">
              Customer Problems Addressed
            </h2>
            <ul className="space-y-3 text-sm text-slate-600 leading-relaxed">
              {service.problemsAddressed.map((prob) => (
                <li key={prob} className="flex items-start gap-2.5">
                  <span className="text-[#2563EB] font-bold" aria-hidden="true">
                    &mdash;
                  </span>
                  <span>{prob}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-8 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#071426]">
              Practical Business Benefits
            </h2>
            <ul className="space-y-3 text-sm text-slate-600 leading-relaxed">
              {service.businessBenefits.map((ben) => (
                <li key={ben} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{ben}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Industry Applications & Implementation Process */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071426] mb-6">
              Relevant Industry Applications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {service.industryApplications.map((app) => (
                <Link
                  key={app.industry}
                  to={app.slug}
                  className="group rounded-xl border border-slate-200 p-6 hover:border-[#2563EB] transition-colors space-y-2"
                >
                  <h3 className="font-display text-base font-bold text-[#071426] group-hover:text-[#2563EB]">
                    {app.industry}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{app.useCase}</p>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071426] mb-6">
              Implementation Process
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.implementationSteps.map((step) => (
                <div key={step.step} className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5">
                  <h3 className="font-display text-base font-bold text-[#071426]">{step.step}</h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-[#F1F5F9] border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071426] mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {service.faqs.map((faq) => (
              <div key={faq.question} className="bg-white border border-slate-200 rounded-xl p-6">
                <h3 className="font-display text-base font-bold text-[#071426]">{faq.question}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Form & Related Services */}
      <section id="service-consultation" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            <ConsultationForm
              sourcePage={`/${service.slug}`}
              defaultService={service.navTitle}
              heading={`Request a Consultation for ${service.navTitle}`}
              subheading="Share your current workflow and goals. We will discuss practical options, integration prerequisites, and next steps."
            />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#071426]">Related AI Services</h2>
              <div className="space-y-4">
                {relatedServices.map((rel) => (
                  <div key={rel.slug} className="pb-4 border-b border-slate-200 last:border-b-0 last:pb-0">
                    <p className="text-xs text-slate-500">{rel.availabilityLabel}</p>
                    <Link
                      to={`/${rel.slug}`}
                      className="font-display text-sm font-bold text-[#071426] hover:text-[#2563EB] block mt-0.5"
                    >
                      {rel.navTitle} &rarr;
                    </Link>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {rel.shortDescription}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
