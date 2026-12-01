import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, CheckCircle2, X, AlertCircle, Layers } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useSite } from '../context/SiteContext';
import { PRODUCT_CATEGORIES, type MarketplaceProductItem } from '../data/marketplaceData';
import { submitPublicWaitlistEntry, type SubmissionConfirmation } from '../lib/firestoreApi';
import { validateWaitlistPayload } from '../utils/validation';

const AVAILABILITY_TEXT: Record<MarketplaceProductItem['availabilityStatus'], string> = {
  available: 'Available',
  consultation_available: 'Available via Consultation',
  waitlist: 'Waitlist Open',
  coming_soon: 'Coming Soon',
};

const FREQUENCY_TEXT: Record<MarketplaceProductItem['subscriptionFrequency'], string> = {
  one_time: 'One-Time',
  monthly: 'Monthly Subscription',
  annual: 'Annual Subscription',
  custom: 'Custom Scope',
  tbd: 'To Be Announced',
};

export const MarketplacePage: React.FC = () => {
  usePageSeo('/ai-products');
  const { products } = useSite();
  const [selectedCategory, setSelectedCategory] = useState<string>('All Categories');
  const [waitlistProduct, setWaitlistProduct] = useState<MarketplaceProductItem | null>(null);

  const modalStartRef = useRef<number>(Date.now());
  const [honeypot, setHoneypot] = useState('');
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [serviceConsent, setServiceConsent] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<SubmissionConfirmation | null>(null);

  const filteredProducts =
    selectedCategory === 'All Categories'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const openWaitlist = (product: MarketplaceProductItem) => {
    setWaitlistProduct(product);
    modalStartRef.current = Date.now();
    setFormErrors({});
    setSubmitError(null);
    setConfirmation(null);
    setFullName('');
    setCompanyName('');
    setEmail('');
    setPhone('');
    setNotes('');
    setServiceConsent(false);
    setMarketingConsent(false);
  };

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!waitlistProduct) return;
    setSubmitError(null);

    const payload = {
      productId: waitlistProduct.id,
      productName: waitlistProduct.name,
      fullName,
      companyName,
      email,
      phone,
      notes,
      serviceInquiryConsent: serviceConsent,
      marketingConsent,
    };

    const validation = validateWaitlistPayload(payload);
    if (!validation.valid) {
      setFormErrors(validation.errors);
      return;
    }

    setFormErrors({});
    setSubmitting(true);
    try {
      const res = await submitPublicWaitlistEntry(payload, {
        websiteHoneypot: honeypot,
        formDurationMs: Date.now() - modalStartRef.current,
      });
      setConfirmation(res);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Could not join the waitlist right now.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-[#071426] text-white py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            surface="dark"
            items={[{ label: 'Home', to: '/' }, { label: 'AI Products' }]}
          />
          <div className="max-w-3xl space-y-4">
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
              AI Products Marketplace &amp; Scalable Business Solutions
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Built to expand as AI Services Near Me launches digital templates, prompt libraries,
              business training courses, and recurring software tools. Managed solutions are
              available through consultation today; upcoming digital products offer waitlist
              registration with zero premature checkout charges.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter Bar */}
      <section className="py-8 bg-[#F1F5F9] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Filter products by category"
            className="flex flex-wrap gap-2"
          >
            {PRODUCT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-[#071426] text-white border-[#071426]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-[#2563EB]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 border border-slate-200 rounded-2xl bg-[#F8FAFC] p-8">
              <Layers className="w-8 h-8 text-slate-400 mx-auto mb-3" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-[#071426]">
                No products listed in this category yet
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                New AI products and digital offerings are added by our team as they are finalized.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('All Categories')}
                className="mt-5 px-4 py-2 text-xs font-semibold text-white bg-[#2563EB] rounded-lg cursor-pointer"
              >
                Show All Categories
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Clean typographic/visual header (no broken images) */}
                    {product.imageUrl ? (
                      <div className="aspect-[16/9] bg-slate-100 border-b border-slate-200">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="px-6 pt-6 pb-4 bg-[#F8FAFC] border-b border-slate-200">
                        <p className="text-xs font-medium text-slate-500">
                          <span>{product.category}</span>
                          <span aria-hidden="true"> · </span>
                          <span
                            className={
                              product.availabilityStatus === 'consultation_available' ||
                              product.availabilityStatus === 'available'
                                ? 'text-emerald-700 font-semibold'
                                : 'text-[#2563EB] font-semibold'
                            }
                          >
                            {AVAILABILITY_TEXT[product.availabilityStatus]}
                          </span>
                        </p>
                        <h2 className="font-display text-xl font-bold text-[#071426] mt-2">
                          {product.name}
                        </h2>
                      </div>
                    )}

                    <div className="p-6 space-y-4">
                      {product.imageUrl && (
                        <div>
                          <p className="text-xs font-medium text-slate-500">
                            {product.category} · {AVAILABILITY_TEXT[product.availabilityStatus]}
                          </p>
                          <h2 className="font-display text-xl font-bold text-[#071426] mt-1">
                            {product.name}
                          </h2>
                        </div>
                      )}

                      <p className="text-sm text-slate-600 leading-relaxed">{product.description}</p>

                      {product.features.length > 0 && (
                        <ul className="space-y-2 text-xs text-slate-700">
                          {product.features.map((feat) => (
                            <li key={feat} className="flex items-start gap-2">
                              <Check
                                className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-slate-100 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#071426]">{product.priceDisplay}</span>
                      <span className="text-slate-500">
                        {FREQUENCY_TEXT[product.subscriptionFrequency]}
                      </span>
                    </div>

                    {product.availabilityStatus === 'consultation_available' ? (
                      <Link
                        to={`/book-consultation?service=${encodeURIComponent(product.name)}`}
                        className="w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors"
                      >
                        Schedule a Consultation
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openWaitlist(product)}
                        className="w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-[#071426] bg-[#F1F5F9] border border-slate-300 rounded-lg hover:bg-slate-200/70 transition-colors cursor-pointer"
                      >
                        {product.availabilityStatus === 'coming_soon'
                          ? 'Coming Soon — Join the Waitlist'
                          : 'Join the Waitlist'}
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Honest architecture note on future checkout */}
          <div className="mt-12 p-6 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm text-slate-600 leading-relaxed">
            <strong className="text-[#071426]">Future Self-Service Checkout &amp; Subscriptions:</strong>{' '}
            This marketplace is architected to support secure checkout, customer accounts,
            subscription management, and digital product delivery once configured and approved by
            our administrator. No online payment processing is active prior to administrator
            activation.
          </div>
        </div>
      </section>

      {/* Waitlist Modal */}
      {waitlistProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="waitlist-dialog-title"
          className="fixed inset-0 z-50 bg-[#071426]/70 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <p className="text-xs font-semibold text-[#2563EB]">Product Waitlist</p>
                <h2 id="waitlist-dialog-title" className="font-display text-xl font-bold text-[#071426] mt-0.5">
                  {waitlistProduct.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setWaitlistProduct(null)}
                aria-label="Close waitlist modal"
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {confirmation ? (
              <div className="py-6 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#071426]">
                      You Are on the Waitlist
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      Reference <span className="font-mono">{confirmation.code}</span>. We will
                      notify you when {waitlistProduct.name} launches.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setWaitlistProduct(null)}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] rounded-lg cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleWaitlistSubmit} noValidate className="pt-5 space-y-4">
                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    tabIndex={-1}
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {submitError && (
                  <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div>
                  <label htmlFor="wait-name" className="block text-xs font-semibold text-[#071426] mb-1">
                    Full Name *
                  </label>
                  <input
                    id="wait-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                  {formErrors.fullName && <p className="text-xs text-red-600 mt-1">{formErrors.fullName}</p>}
                </div>

                <div>
                  <label htmlFor="wait-company" className="block text-xs font-semibold text-[#071426] mb-1">
                    Company Name
                  </label>
                  <input
                    id="wait-company"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="wait-email" className="block text-xs font-semibold text-[#071426] mb-1">
                      Email Address *
                    </label>
                    <input
                      id="wait-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                    {formErrors.email && <p className="text-xs text-red-600 mt-1">{formErrors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="wait-phone" className="block text-xs font-semibold text-[#071426] mb-1">
                      Phone (Optional)
                    </label>
                    <input
                      id="wait-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                    {formErrors.phone && <p className="text-xs text-red-600 mt-1">{formErrors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="wait-notes" className="block text-xs font-semibold text-[#071426] mb-1">
                    What would you like this product to help with?
                  </label>
                  <textarea
                    id="wait-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>

                <div className="space-y-2.5 pt-2 border-t border-slate-200">
                  <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={serviceConsent}
                      onChange={(e) => setServiceConsent(e.target.checked)}
                      className="mt-0.5 rounded border-slate-300"
                    />
                    <span>
                      <strong>Launch Notification Consent (Required):</strong> Notify me when{' '}
                      {waitlistProduct.name} becomes available.
                    </span>
                  </label>
                  {formErrors.serviceInquiryConsent && (
                    <p className="text-xs text-red-600">{formErrors.serviceInquiryConsent}</p>
                  )}

                  <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={marketingConsent}
                      onChange={(e) => setMarketingConsent(e.target.checked)}
                      className="mt-0.5 rounded border-slate-300"
                    />
                    <span>
                      <strong>Optional Promotional Updates:</strong> Send occasional updates about
                      other AI Services Near Me products. Optional.
                    </span>
                  </label>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setWaitlistProduct(null)}
                    className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-[#071426] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? 'Joining...' : 'Join Waitlist'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
