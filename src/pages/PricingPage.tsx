import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Info } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useSite } from '../context/SiteContext';

export const PricingPage: React.FC = () => {
  usePageSeo('/pricing');
  const { pricingConfig } = useSite();

  return (
    <div>
      <section className="bg-[#071426] text-white py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            surface="dark"
            items={[{ label: 'Home', to: '/' }, { label: 'Pricing' }]}
          />
          <div className="max-w-3xl space-y-4">
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
              Transparent AI Service Categories Built Around Your Scope
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {pricingConfig.pricingNote}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {pricingConfig.tiers.map((tier) => {
              const isHighlighted = tier.id === 'growth';
              const hasConfiguredFee =
                pricingConfig.showConfiguredPrices &&
                Boolean(tier.monthlyFee || tier.setupFee || tier.oneTimePackage);

              return (
                <article
                  key={tier.id}
                  className={`rounded-2xl border p-8 flex flex-col justify-between ${
                    isHighlighted
                      ? 'border-[#2563EB] bg-[#F8FAFC]'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="space-y-6">
                    <div>
                      <p className="text-xs font-semibold text-[#2563EB]">
                        {tier.id === 'starter'
                          ? 'Category 01'
                          : tier.id === 'growth'
                            ? 'Category 02 · Most Common for Growing Teams'
                            : 'Category 03'}
                      </p>
                      <h2 className="font-display text-2xl font-bold text-[#071426] mt-1.5">
                        {tier.name}
                      </h2>
                      <p className="text-xs font-medium text-slate-500 mt-1.5">{tier.audience}</p>
                    </div>

                    {/* Price Display (honest Request a Quote unless configured in /admin) */}
                    <div className="py-4 border-y border-slate-200 space-y-1.5">
                      {hasConfiguredFee ? (
                        <div className="space-y-1 text-sm tabular-nums">
                          {tier.monthlyFee && (
                            <p className="font-display text-2xl font-extrabold text-[#071426]">
                              {tier.monthlyFee}{' '}
                              <span className="text-xs font-normal text-slate-500">/ month</span>
                            </p>
                          )}
                          {tier.setupFee && (
                            <p className="text-xs text-slate-600">Setup Fee: {tier.setupFee}</p>
                          )}
                          {tier.oneTimePackage && (
                            <p className="text-xs text-slate-600">
                              One-Time Package: {tier.oneTimePackage}
                            </p>
                          )}
                        </div>
                      ) : (
                        <div>
                          <p className="font-display text-2xl font-bold text-[#071426]">
                            Custom Quote
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5">
                            Scoped cleanly after your free consultation
                          </p>
                        </div>
                      )}
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">{tier.summary}</p>

                    <div>
                      <h3 className="text-xs font-semibold text-[#071426] mb-3">
                        Included Capabilities
                      </h3>
                      <ul className="space-y-2.5 text-sm text-slate-700">
                        {tier.includedFeatures.map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <Check
                              className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {tier.optionalAddOns.length > 0 && (
                      <div className="pt-4 border-t border-slate-200">
                        <h3 className="text-xs font-semibold text-[#071426] mb-2">
                          Optional Add-Ons
                        </h3>
                        <ul className="space-y-1.5 text-xs text-slate-600">
                          {tier.optionalAddOns.map((addon) => (
                            <li key={addon}>&mdash; {addon}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="pt-4 border-t border-slate-200 space-y-2 text-xs text-slate-500">
                      <p>
                        <strong className="text-slate-700">Usage Limits:</strong> {tier.usageLimits}
                      </p>
                      <p>
                        <strong className="text-slate-700">Terms:</strong> {tier.subscriptionTerms}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8">
                    <Link
                      to={`/book-consultation?service=${encodeURIComponent(tier.name)}`}
                      className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                        isHighlighted
                          ? 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
                          : 'bg-[#071426] text-white hover:bg-[#0F2340]'
                      }`}
                    >
                      {tier.ctaLabel || 'Request a Quote'}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-12 flex items-start gap-3 p-6 rounded-xl bg-[#F1F5F9] border border-slate-200 text-sm text-slate-600 leading-relaxed">
            <Info className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              Every proposal from AI Services Near Me (IC Solutions Inc.) clearly itemizes setup
              scope, optional recurring support, and any third-party software accounts owned
              directly by your business. We never auto-enroll clients in surprise subscriptions.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
