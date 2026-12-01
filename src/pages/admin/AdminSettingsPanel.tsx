import React, { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import {
  fetchAdminIntegrations,
  saveAdminIntegration,
  savePublicContentSection,
  type AdminIntegrationConfig,
} from '../../lib/firestoreApi';
import type { PublicContactConfig } from '../../data/marketplaceData';

const DEFAULT_INTEGRATIONS: AdminIntegrationConfig[] = [
  {
    id: 'calendar_booking',
    integrationKey: 'calendar_booking',
    enabled: false,
    provider: 'Google Calendar / Calendly',
    endpointOrUrl: '',
    notes: 'Appointments remain pending until verified calendar integration is enabled.',
  },
  {
    id: 'crm_sync',
    integrationKey: 'crm_sync',
    enabled: false,
    provider: 'External CRM Webhook',
    endpointOrUrl: '',
    notes: 'Configure authorized CRM API/webhook endpoints here.',
  },
  {
    id: 'email_notifications',
    integrationKey: 'email_notifications',
    enabled: false,
    provider: 'Admin Email Notification Webhook',
    endpointOrUrl: '',
    notes: 'Server-side webhook URL should be set in ADMIN_NOTIFICATION_WEBHOOK_URL env secret.',
  },
  {
    id: 'payments_config',
    integrationKey: 'payments_config',
    enabled: false,
    provider: 'Future Checkout Provider (Inactive)',
    endpointOrUrl: '',
    notes: 'Paid services and payment processing remain inactive until explicitly configured.',
  },
];

export const AdminSettingsPanel: React.FC = () => {
  const { contactConfig, analyticsConfig, refreshPublicContent } = useSite();
  const [contactDraft, setContactDraft] = useState<PublicContactConfig>(contactConfig);
  const [gaId, setGaId] = useState(analyticsConfig.googleAnalyticsId);
  const [gscTag, setGscTag] = useState(analyticsConfig.googleSearchConsoleTag);
  const [integrations, setIntegrations] = useState<AdminIntegrationConfig[]>(DEFAULT_INTEGRATIONS);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    void (async () => {
      try {
        const stored = await fetchAdminIntegrations();
        if (stored.length > 0) {
          const map = new Map<string, AdminIntegrationConfig>();
          DEFAULT_INTEGRATIONS.forEach((d) => map.set(d.integrationKey, d));
          stored.forEach((s) => map.set(s.integrationKey, s));
          setIntegrations(Array.from(map.values()));
        }
      } catch {
        // Keep defaults until first save
      }
    })();
  }, []);

  const handleSaveContact = async () => {
    setNotice(null);
    try {
      await savePublicContentSection(
        'contact_info',
        contactDraft as unknown as Record<string, unknown>
      );
      await savePublicContentSection('analytics_public', {
        googleAnalyticsId: gaId.trim(),
        googleSearchConsoleTag: gscTag.trim(),
      });
      await refreshPublicContent();
      setNotice('Business contact settings and SEO verification tags saved.');
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Failed to save contact settings.');
    }
  };

  const handleSaveIntegration = async (item: AdminIntegrationConfig) => {
    setNotice(null);
    try {
      await saveAdminIntegration(item.integrationKey, {
        enabled: item.enabled,
        provider: item.provider,
        endpointOrUrl: item.endpointOrUrl,
        notes: item.notes,
      });
      setNotice(`Saved configuration for ${item.provider}.`);
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Failed to save integration.');
    }
  };

  return (
    <div className="space-y-8 text-xs">
      {notice && (
        <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 font-medium text-[#071426]">
          {notice}
        </div>
      )}

      {/* 1. Business Contact & Optional Social Links */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-[#071426]">
              Business Contact Information &amp; SEO Tags
            </h2>
            <p className="text-slate-500">
              Leave email, street address, business hours, or social links blank if you do not want
              them displayed publicly.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void handleSaveContact()}
            className="inline-flex items-center gap-1.5 px-4 py-2 font-semibold text-white bg-[#2563EB] rounded-lg cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            Save Settings
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block font-semibold text-[#071426] mb-1">Telephone</label>
            <input
              type="text"
              value={contactDraft.phone}
              onChange={(e) => setContactDraft({ ...contactDraft, phone: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#071426] mb-1">
              Public Business Email (Optional)
            </label>
            <input
              type="email"
              value={contactDraft.businessEmail}
              onChange={(e) => setContactDraft({ ...contactDraft, businessEmail: e.target.value })}
              placeholder="Leave blank if hidden"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#071426] mb-1">
              Business Hours (Optional)
            </label>
            <input
              type="text"
              value={contactDraft.businessHours}
              onChange={(e) => setContactDraft({ ...contactDraft, businessHours: e.target.value })}
              placeholder="e.g., Mon–Fri 9 AM – 5 PM ET"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#071426] mb-1">
              Street Address (Optional)
            </label>
            <input
              type="text"
              value={contactDraft.streetAddress}
              onChange={(e) => setContactDraft({ ...contactDraft, streetAddress: e.target.value })}
              placeholder="Leave blank unless publishing office address"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#071426] mb-1">
              Google Analytics ID (GA4)
            </label>
            <input
              type="text"
              value={gaId}
              onChange={(e) => setGaId(e.target.value)}
              placeholder="G-XXXXXXXXXX"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#071426] mb-1">
              Google Search Console Verification Code
            </label>
            <input
              type="text"
              value={gscTag}
              onChange={(e) => setGscTag(e.target.value)}
              placeholder="Meta verification content token"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#071426] mb-1">LinkedIn URL</label>
            <input
              type="url"
              value={contactDraft.linkedinUrl}
              onChange={(e) => setContactDraft({ ...contactDraft, linkedinUrl: e.target.value })}
              placeholder="https://linkedin.com/company/..."
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#071426] mb-1">Facebook URL</label>
            <input
              type="url"
              value={contactDraft.facebookUrl}
              onChange={(e) => setContactDraft({ ...contactDraft, facebookUrl: e.target.value })}
              placeholder="https://facebook.com/..."
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#071426] mb-1">YouTube URL</label>
            <input
              type="url"
              value={contactDraft.youtubeUrl}
              onChange={(e) => setContactDraft({ ...contactDraft, youtubeUrl: e.target.value })}
              placeholder="https://youtube.com/..."
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* 2. Configurable Integrations (Admin-Only Collection) */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div>
          <h2 className="font-display text-lg font-bold text-[#071426]">
            External Integrations Configuration (Admin-Only)
          </h2>
          <p className="text-slate-500">
            Configure Google Calendar, Calendly, CRM sync, email notifications, and future checkout
            integrations. Private API secrets must be placed in server environment variables, never
            in client settings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {integrations.map((item, idx) => (
            <div
              key={item.integrationKey}
              className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-sm font-bold text-[#071426]">{item.provider}</h3>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={item.enabled}
                    onChange={(e) => {
                      const next = [...integrations];
                      next[idx] = { ...item, enabled: e.target.checked };
                      setIntegrations(next);
                    }}
                  />
                  <span>{item.enabled ? 'Enabled' : 'Inactive'}</span>
                </label>
              </div>
              <input
                type="text"
                placeholder="Booking URL / Endpoint Reference"
                value={item.endpointOrUrl}
                onChange={(e) => {
                  const next = [...integrations];
                  next[idx] = { ...item, endpointOrUrl: e.target.value };
                  setIntegrations(next);
                }}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg"
              />
              <textarea
                rows={2}
                value={item.notes}
                onChange={(e) => {
                  const next = [...integrations];
                  next[idx] = { ...item, notes: e.target.value };
                  setIntegrations(next);
                }}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg"
              />
              <button
                type="button"
                onClick={() => void handleSaveIntegration(item)}
                className="px-3.5 py-1.5 font-semibold text-white bg-[#071426] rounded-lg hover:bg-[#0F2340] cursor-pointer"
              >
                Save Integration
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
