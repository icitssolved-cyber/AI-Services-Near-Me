import React, { useState } from 'react';
import { Plus, Trash2, Save } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import {
  deleteMarketplaceProductAdmin,
  saveManagedServiceAdmin,
  saveMarketplaceProductAdmin,
  savePublicContentSection,
} from '../../lib/firestoreApi';
import { PRODUCT_CATEGORIES, type MarketplaceProductItem, type PricingConfigPayload } from '../../data/marketplaceData';
import type { ServiceAvailability } from '../../data/servicesData';

export const AdminCatalogPanel: React.FC = () => {
  const { services, products, pricingConfig, refreshPublicContent } = useSite();
  const [notice, setNotice] = useState<string | null>(null);

  // Editable Pricing State
  const [pricingDraft, setPricingDraft] = useState<PricingConfigPayload>(pricingConfig);
  const [savingPricing, setSavingPricing] = useState(false);

  // New Product Form State
  const [newProdName, setNewProdName] = useState('');
  const [newProdCat, setNewProdCat] = useState<string>(PRODUCT_CATEGORIES[1]);
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdPrice, setNewProdPrice] = useState('Coming Soon');
  const [newProdFreq, setNewProdFreq] =
    useState<MarketplaceProductItem['subscriptionFrequency']>('tbd');
  const [newProdAvail, setNewProdAvail] =
    useState<MarketplaceProductItem['availabilityStatus']>('coming_soon');
  const [newProdFeatures, setNewProdFeatures] = useState('');

  const handleSavePricing = async () => {
    setSavingPricing(true);
    setNotice(null);
    try {
      await savePublicContentSection(
        'pricing_config',
        pricingDraft as unknown as Record<string, unknown>
      );
      await refreshPublicContent();
      setNotice('Pricing configuration saved and updated on /pricing.');
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Failed to save pricing.');
    } finally {
      setSavingPricing(false);
    }
  };

  const handleServiceAvailabilityChange = async (
    slug: string,
    title: string,
    shortDescription: string,
    availability: ServiceAvailability,
    sortOrder: number
  ) => {
    setNotice(null);
    try {
      await saveManagedServiceAdmin(slug, {
        slug,
        title,
        shortDescription,
        availability,
        featured: sortOrder < 2,
        sortOrder,
      });
      await refreshPublicContent();
      setNotice(`Updated availability for ${title}.`);
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Could not update service.');
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim() || newProdDesc.trim().length < 10) {
      setNotice('Enter a product name and description (at least 10 characters).');
      return;
    }
    const id = `prod_${Date.now()}`;
    try {
      await saveMarketplaceProductAdmin(id, {
        name: newProdName.trim(),
        category: newProdCat,
        description: newProdDesc.trim(),
        features: newProdFeatures
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 12),
        priceDisplay: newProdPrice.trim() || 'Coming Soon',
        subscriptionFrequency: newProdFreq,
        imageUrl: '',
        demoVideoUrl: '',
        availabilityStatus: newProdAvail,
        checkoutEnabled: false,
      });
      setNewProdName('');
      setNewProdDesc('');
      setNewProdFeatures('');
      await refreshPublicContent();
      setNotice('New AI product added to the marketplace.');
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Failed to save product.');
    }
  };

  return (
    <div className="space-y-8">
      {notice && (
        <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-xs font-medium text-[#071426]">
          {notice}
        </div>
      )}

      {/* 1. Pricing Configuration Editor */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-[#071426]">
              Pricing Categories Configuration
            </h2>
            <p className="text-xs text-slate-500">
              Edit setup fees, monthly service fees, one-time packages, limits, and terms for
              Starter, Business Growth, and Custom Enterprise categories.
            </p>
          </div>
          <button
            type="button"
            disabled={savingPricing}
            onClick={() => void handleSavePricing()}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            {savingPricing ? 'Saving...' : 'Save Pricing Configuration'}
          </button>
        </div>

        <label className="flex items-center gap-2.5 text-xs font-medium text-[#071426] cursor-pointer">
          <input
            type="checkbox"
            checked={pricingDraft.showConfiguredPrices}
            onChange={(e) =>
              setPricingDraft({ ...pricingDraft, showConfiguredPrices: e.target.checked })
            }
            className="rounded border-slate-300"
          />
          Display configured dollar figures publicly on /pricing (leave unchecked to display
          &ldquo;Custom Quote&rdquo;)
        </label>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {pricingDraft.tiers.map((tier, idx) => (
            <div
              key={tier.id}
              className="p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] space-y-3 text-xs"
            >
              <h3 className="font-display text-sm font-bold text-[#071426]">{tier.name}</h3>
              <div>
                <label className="block text-slate-600 mb-1">Setup Fee</label>
                <input
                  type="text"
                  value={tier.setupFee}
                  onChange={(e) => {
                    const next = [...pricingDraft.tiers];
                    next[idx] = { ...tier, setupFee: e.target.value };
                    setPricingDraft({ ...pricingDraft, tiers: next });
                  }}
                  placeholder="e.g., $750 one-time"
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-slate-600 mb-1">Monthly Service Fee</label>
                <input
                  type="text"
                  value={tier.monthlyFee}
                  onChange={(e) => {
                    const next = [...pricingDraft.tiers];
                    next[idx] = { ...tier, monthlyFee: e.target.value };
                    setPricingDraft({ ...pricingDraft, tiers: next });
                  }}
                  placeholder="e.g., $495/mo"
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-slate-600 mb-1">One-Time Package Option</label>
                <input
                  type="text"
                  value={tier.oneTimePackage}
                  onChange={(e) => {
                    const next = [...pricingDraft.tiers];
                    next[idx] = { ...tier, oneTimePackage: e.target.value };
                    setPricingDraft({ ...pricingDraft, tiers: next });
                  }}
                  placeholder="Optional one-time price"
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-slate-600 mb-1">Usage Limits</label>
                <input
                  type="text"
                  value={tier.usageLimits}
                  onChange={(e) => {
                    const next = [...pricingDraft.tiers];
                    next[idx] = { ...tier, usageLimits: e.target.value };
                    setPricingDraft({ ...pricingDraft, tiers: next });
                  }}
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-slate-600 mb-1">Subscription Terms</label>
                <input
                  type="text"
                  value={tier.subscriptionTerms}
                  onChange={(e) => {
                    const next = [...pricingDraft.tiers];
                    next[idx] = { ...tier, subscriptionTerms: e.target.value };
                    setPricingDraft({ ...pricingDraft, tiers: next });
                  }}
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Manage AI Service Availability */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-[#071426]">
          AI Services Status Controls
        </h2>
        <div className="divide-y divide-slate-100">
          {services.map((svc, idx) => (
            <div
              key={svc.slug}
              className="py-3 flex flex-wrap items-center justify-between gap-3 text-xs"
            >
              <div>
                <p className="font-semibold text-[#071426]">{svc.navTitle}</p>
                <p className="text-slate-500 font-mono">/{svc.slug}</p>
              </div>
              <select
                aria-label={`Availability for ${svc.navTitle}`}
                value={svc.availability}
                onChange={(e) =>
                  void handleServiceAvailabilityChange(
                    svc.slug,
                    svc.navTitle,
                    svc.shortDescription,
                    e.target.value as ServiceAvailability,
                    idx
                  )
                }
                className="px-3 py-1.5 border border-slate-300 rounded-lg bg-white"
              >
                <option value="available_now">Available Now</option>
                <option value="consultation_only">Available via Consultation</option>
                <option value="under_development">Under Development</option>
              </select>
            </div>
          ))}
        </div>
      </div>

      {/* 3. AI Products Marketplace Manager */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
        <h2 className="font-display text-lg font-bold text-[#071426]">
          AI Products Marketplace Manager ({products.length})
        </h2>

        <form
          onSubmit={handleAddProduct}
          className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-3 text-xs"
        >
          <p className="font-semibold text-[#071426]">Add New Product / Digital Offering</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <input
              type="text"
              placeholder="Product Name *"
              value={newProdName}
              onChange={(e) => setNewProdName(e.target.value)}
              className="px-3 py-2 bg-white border border-slate-300 rounded-lg"
            />
            <select
              value={newProdCat}
              onChange={(e) => setNewProdCat(e.target.value)}
              className="px-3 py-2 bg-white border border-slate-300 rounded-lg"
            >
              {PRODUCT_CATEGORIES.filter((c) => c !== 'All Categories').map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Price Display (e.g., Coming Soon)"
              value={newProdPrice}
              onChange={(e) => setNewProdPrice(e.target.value)}
              className="px-3 py-2 bg-white border border-slate-300 rounded-lg"
            />
            <select
              value={newProdAvail}
              onChange={(e) =>
                setNewProdAvail(e.target.value as MarketplaceProductItem['availabilityStatus'])
              }
              className="px-3 py-2 bg-white border border-slate-300 rounded-lg"
            >
              <option value="coming_soon">Coming Soon</option>
              <option value="waitlist">Waitlist Open</option>
              <option value="consultation_available">Consultation Available</option>
              <option value="available">Available</option>
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <textarea
              rows={2}
              placeholder="Product description (min 10 chars) *"
              value={newProdDesc}
              onChange={(e) => setNewProdDesc(e.target.value)}
              className="px-3 py-2 bg-white border border-slate-300 rounded-lg"
            />
            <textarea
              rows={2}
              placeholder="Key features (one per line)"
              value={newProdFeatures}
              onChange={(e) => setNewProdFeatures(e.target.value)}
              className="px-3 py-2 bg-white border border-slate-300 rounded-lg"
            />
          </div>
          <div className="flex items-center justify-between gap-3">
            <select
              value={newProdFreq}
              onChange={(e) =>
                setNewProdFreq(e.target.value as MarketplaceProductItem['subscriptionFrequency'])
              }
              className="px-3 py-2 bg-white border border-slate-300 rounded-lg"
            >
              <option value="tbd">Billing Frequency: TBD</option>
              <option value="one_time">One-Time</option>
              <option value="monthly">Monthly</option>
              <option value="annual">Annual</option>
              <option value="custom">Custom</option>
            </select>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Product
            </button>
          </div>
        </form>

        <div className="divide-y divide-slate-100 text-xs">
          {products.map((prod) => (
            <div key={prod.id} className="py-3 flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-[#071426]">{prod.name}</p>
                <p className="text-slate-500">
                  {prod.category} · {prod.priceDisplay} · {prod.availabilityStatus}
                </p>
              </div>
              {prod.id.startsWith('prod_') && (
                <button
                  type="button"
                  onClick={async () => {
                    await deleteMarketplaceProductAdmin(prod.id);
                    await refreshPublicContent();
                  }}
                  aria-label={`Delete ${prod.name}`}
                  className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
