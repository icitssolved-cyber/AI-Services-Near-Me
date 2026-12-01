import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useSite } from '../context/SiteContext';
import type { ServiceAvailability } from '../data/servicesData';

type FilterKey = 'all' | ServiceAvailability;

export const ServicesHubPage: React.FC = () => {
  usePageSeo('/ai-services');
  const { services } = useSite();
  const [filter, setFilter] = useState<FilterKey>('all');

  const filteredServices =
    filter === 'all' ? services : services.filter((s) => s.availability === filter);

  return (
    <div>
      {/* Header Banner */}
      <section className="bg-[#071426] text-white py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            surface="dark"
            items={[{ label: 'Home', to: '/' }, { label: 'AI Services' }]}
          />
          <div className="max-w-3xl space-y-4">
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
              Done-for-You AI Services Built for Everyday Businesses
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              We clearly distinguish between services available today, workflows scoped individually
              through consultation, and upcoming capabilities under development—so you always know
              what is ready right now.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Dedicated Industry Solution: Automotive AI BDC */}
      <section className="py-12 bg-[#F1F5F9] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#2563EB]">
                Specialized Vertical Solution · Available Now
              </p>
              <h2 className="font-display text-2xl font-bold text-[#071426] mt-1">
                Automotive AI BDC &amp; Dealership Customer Follow-Up
              </h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Built specifically for automotive dealerships and sales teams: missed-call analysis,
                unanswered text detection, 30- to 180-day lead reactivation, and salesperson
                approval controls—with an interactive simulation you can test live.
              </p>
            </div>
            <Link
              to="/automotive-ai-bdc"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
            >
              Explore Automotive AI BDC
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Filterable Services Directory */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <h2 className="font-display text-2xl font-bold text-[#071426]">
              Complete AI Services Directory
            </h2>
            <div
              role="tablist"
              aria-label="Filter services by availability"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F1F5F9] rounded-lg"
            >
              {[
                { key: 'all', label: 'All Services' },
                { key: 'available_now', label: 'Available Now' },
                { key: 'consultation_only', label: 'Via Consultation' },
                { key: 'under_development', label: 'Under Development' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.key}
                  onClick={() => setFilter(tab.key as FilterKey)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    filter === tab.key
                      ? 'bg-white text-[#071426] shadow-sm'
                      : 'text-slate-600 hover:text-[#071426]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <article
                key={service.slug}
                className="rounded-xl border border-slate-200 bg-white p-6 hover:border-[#2563EB] transition-colors flex flex-col justify-between gap-6"
              >
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    <span
                      className={
                        service.availability === 'available_now'
                          ? 'text-emerald-700 font-semibold'
                          : service.availability === 'consultation_only'
                            ? 'text-[#2563EB] font-semibold'
                            : 'text-amber-700 font-semibold'
                      }
                    >
                      {service.availabilityLabel}
                    </span>
                    <span aria-hidden="true"> · </span>
                    <span>Done-for-You</span>
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#071426] mt-2">
                    {service.navTitle}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                <Link
                  to={`/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                >
                  View Service Details
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
