import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Download,
  LogOut,
  Search,
  Shield,
  Trash2,
  RefreshCw,
  Users,
  Video,
  Package,
  FileText,
  Settings,
  AlertCircle,
} from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { usePageSeo } from '../../hooks/usePageSeo';
import { BrandLogo } from '../../components/BrandLogo';
import { BOOTSTRAP_ADMIN_EMAIL } from '../../lib/firebase';
import {
  deleteLeadAdmin,
  deleteVideoRequestAdmin,
  deleteWaitlistEntryAdmin,
  fetchAllLeadsAdmin,
  fetchVideoRequestsAdmin,
  fetchWaitlistAdmin,
  updateLeadAdmin,
  updateVideoRequestAdmin,
  type StoredVideoRequest,
  type StoredWaitlistEntry,
} from '../../lib/firestoreApi';
import { computeLeadMetrics, exportLeadsToCsv, type StoredLead } from '../../utils/adminMetrics';
import { AdminCatalogPanel } from './AdminCatalogPanel';
import { AdminContentPanel } from './AdminContentPanel';
import { AdminSettingsPanel } from './AdminSettingsPanel';

type AdminTab = 'leads' | 'requests' | 'catalog' | 'content' | 'settings';

export const AdminDashboardPage: React.FC = () => {
  usePageSeo('/admin', {
    title: 'Administrator Dashboard | AI Services Near Me',
    robots: 'noindex, nofollow',
  });

  const { user, authReady, isAdmin, signInWithGoogle, signOutUser } = useSite();
  const [activeTab, setActiveTab] = useState<AdminTab>('leads');

  const [leads, setLeads] = useState<StoredLead[]>([]);
  const [videoRequests, setVideoRequests] = useState<StoredVideoRequest[]>([]);
  const [waitlistEntries, setWaitlistEntries] = useState<StoredWaitlistEntry[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  // Leads filters & selection
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [tempFilter, setTempFilter] = useState('all');
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [savingLead, setSavingLead] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const loadAdminData = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingData(true);
    setDataError(null);
    try {
      const [fetchedLeads, fetchedVideos, fetchedWaitlist] = await Promise.all([
        fetchAllLeadsAdmin(),
        fetchVideoRequestsAdmin(),
        fetchWaitlistAdmin(),
      ]);
      setLeads(fetchedLeads);
      setVideoRequests(fetchedVideos);
      setWaitlistEntries(fetchedWaitlist);
    } catch (err) {
      setDataError(
        err instanceof Error
          ? err.message
          : 'Failed to load administrator records from Firestore.'
      );
    } finally {
      setLoadingData(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (authReady && isAdmin) {
      void loadAdminData();
    }
  }, [authReady, isAdmin, loadAdminData]);

  const metrics = useMemo(() => computeLeadMetrics(leads), [leads]);

  const filteredLeads = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return leads.filter((lead) => {
      const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
      const matchesTemp = tempFilter === 'all' || lead.temperature === tempFilter;
      const matchesSearch =
        !q ||
        `${lead.firstName} ${lead.lastName}`.toLowerCase().includes(q) ||
        lead.companyName.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q) ||
        lead.phone.toLowerCase().includes(q) ||
        lead.leadCode.toLowerCase().includes(q) ||
        lead.industry.toLowerCase().includes(q);
      return matchesStatus && matchesTemp && matchesSearch;
    });
  }, [leads, searchTerm, statusFilter, tempFilter]);

  const selectedLead = useMemo(
    () => leads.find((l) => l.id === selectedLeadId) || null,
    [leads, selectedLeadId]
  );

  const handleUpdateLeadField = async (
    leadId: string,
    updates: Partial<
      Pick<
        StoredLead,
        'status' | 'temperature' | 'appointmentStatus' | 'followUpDate' | 'internalNotes'
      >
    >
  ) => {
    setSavingLead(true);
    setStatusMessage(null);
    try {
      await updateLeadAdmin(leadId, updates);
      setLeads((prev) => prev.map((l) => (l.id === leadId ? { ...l, ...updates } : l)));
      setStatusMessage('Lead record updated.');
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Failed to update lead.');
    } finally {
      setSavingLead(false);
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    try {
      await deleteLeadAdmin(leadId);
      setLeads((prev) => prev.filter((l) => l.id !== leadId));
      if (selectedLeadId === leadId) setSelectedLeadId(null);
      setStatusMessage('Lead record permanently deleted.');
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Failed to delete lead.');
    }
  };

  const handleExportCsv = () => {
    const csv = exportLeadsToCsv(filteredLeads);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ai-services-near-me-leads-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleGoogleLogin = async () => {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Sign-in was cancelled or failed. Please try again.'
      );
    }
  };

  // Loading auth state
  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#F1F5F9] flex items-center justify-center p-6">
        <p className="text-sm text-slate-600">Verifying administrator session...</p>
      </div>
    );
  }

  // Unauthenticated or unauthorized user gate
  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen bg-[#071426] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 p-8 space-y-6">
          <div className="flex flex-col items-center text-center">
            <BrandLogo variant="stacked" surface="light" />
            <h1 className="font-display text-xl font-bold text-[#071426] mt-6">
              Administrator Portal
            </h1>
            <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
              Protected by Firebase Authentication and Firestore security rules. Sign in with an
              authorized administrator Google account to access lead records, appointments, and site
              settings.
            </p>
          </div>

          {authError && (
            <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          {user && !isAdmin && (
            <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-2">
              <p className="font-semibold">Access Restricted</p>
              <p>
                Signed in as <strong>{user.email}</strong>, which is not authorized as an
                administrator. Only the verified owner account ({BOOTSTRAP_ADMIN_EMAIL}) or an
                approved admin UID can read customer data.
              </p>
              <button
                type="button"
                onClick={() => void signOutUser()}
                className="text-xs font-semibold text-[#2563EB] underline cursor-pointer"
              >
                Sign out and switch account
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => void handleGoogleLogin()}
            className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors cursor-pointer"
          >
            <Shield className="w-4 h-4" aria-hidden="true" />
            Sign In with Authorized Google Account
          </button>

          <div className="text-center pt-2 border-t border-slate-100">
            <Link to="/" className="text-xs font-medium text-slate-500 hover:text-[#071426]">
              &larr; Return to AIServicesNearMe.com
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F1F5F9] flex flex-col lg:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full lg:w-64 bg-[#071426] text-slate-300 flex flex-col justify-between shrink-0 border-b lg:border-b-0 lg:border-r border-slate-800">
        <div className="p-5 space-y-6">
          <div className="flex items-center justify-between">
            <Link to="/" aria-label="Return to public site">
              <BrandLogo variant="horizontal" surface="dark" />
            </Link>
          </div>

          <nav aria-label="Admin sections" className="space-y-1">
            {[
              { id: 'leads', label: 'Leads & Appointments', icon: Users },
              { id: 'requests', label: 'Video & Waitlist', icon: Video },
              { id: 'catalog', label: 'Services, Products & Pricing', icon: Package },
              { id: 'content', label: 'Articles, Videos & Legal', icon: FileText },
              { id: 'settings', label: 'Contact & Integrations', icon: Settings },
            ].map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id as AdminTab)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#2563EB] text-white'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-5 border-t border-slate-800 space-y-3 text-xs">
          <div>
            <p className="text-slate-400">Signed in as</p>
            <p className="text-white font-medium truncate">{user.email}</p>
          </div>
          <div className="flex items-center justify-between gap-2">
            <Link to="/" className="text-slate-400 hover:text-white">
              View Site
            </Link>
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="flex-1 min-w-0">
        {/* Top Bar */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs text-slate-500">AI Services Near Me / Admin Portal</p>
            <h1 className="font-display text-xl font-bold text-[#071426]">
              {activeTab === 'leads'
                ? 'Lead Management & Appointments'
                : activeTab === 'requests'
                  ? 'Video Project Requests & Product Waitlist'
                  : activeTab === 'catalog'
                    ? 'Services, Marketplace Products & Pricing'
                    : activeTab === 'content'
                      ? 'Blog Articles, Video Portfolio, Testimonials & Legal'
                      : 'Business Contact Info, SEO & Integrations'}
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadAdminData()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#071426] border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              Refresh Data
            </button>
            {activeTab === 'leads' && (
              <button
                type="button"
                onClick={handleExportCsv}
                disabled={filteredLeads.length === 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] disabled:opacity-50 cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                Export CSV ({filteredLeads.length})
              </button>
            )}
          </div>
        </header>

        <div className="p-6 space-y-6">
          {dataError && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800">
              {dataError}
            </div>
          )}
          {statusMessage && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-900">
              {statusMessage}
            </div>
          )}

          {/* TAB 1: LEADS & APPOINTMENTS */}
          {activeTab === 'leads' && (
            <div className="space-y-6">
              {/* Real Stored Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
                {[
                  { label: 'Total Leads', value: metrics.totalLeads },
                  { label: 'New Leads', value: metrics.newLeads },
                  { label: 'Hot Leads', value: metrics.hotLeads },
                  { label: 'Warm Leads', value: metrics.warmLeads },
                  { label: 'Cold Leads', value: metrics.coldLeads },
                  { label: 'Pending Appts', value: metrics.pendingAppointments },
                  { label: 'Confirmed Appts', value: metrics.confirmedAppointments },
                  { label: 'Converted', value: metrics.convertedCustomers },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white border border-slate-200 rounded-xl p-3.5"
                  >
                    <p className="text-[11px] font-medium text-slate-500 truncate">{stat.label}</p>
                    <p className="font-mono text-2xl font-bold text-[#071426] mt-1 tabular-nums">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Search & Filters */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center gap-3">
                <div className="relative flex-1 min-w-[220px]">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search name, company, email, phone, code..."
                    className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <select
                  aria-label="Filter by status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                >
                  <option value="all">All Statuses</option>
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="qualified">Qualified</option>
                  <option value="proposal_sent">Proposal Sent</option>
                  <option value="converted">Converted</option>
                  <option value="archived">Archived</option>
                </select>
                <select
                  aria-label="Filter by lead temperature"
                  value={tempFilter}
                  onChange={(e) => setTempFilter(e.target.value)}
                  className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                >
                  <option value="all">All Temperatures</option>
                  <option value="hot">Hot</option>
                  <option value="warm">Warm</option>
                  <option value="cold">Cold</option>
                  <option value="unclassified">Unclassified</option>
                </select>
              </div>

              {/* Table + Inspector Split */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                <div className="xl:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
                  {loadingData ? (
                    <div className="p-8 text-sm text-slate-500">Loading stored leads...</div>
                  ) : filteredLeads.length === 0 ? (
                    <div className="p-10 text-center text-sm text-slate-500">
                      No leads found matching the current filters. New consultation and contact
                      submissions will appear here automatically.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-[#F8FAFC] border-b border-slate-200 text-slate-600">
                          <tr>
                            <th className="px-4 py-3 font-semibold">Lead</th>
                            <th className="px-4 py-3 font-semibold">Industry</th>
                            <th className="px-4 py-3 font-semibold">Temp</th>
                            <th className="px-4 py-3 font-semibold">Status</th>
                            <th className="px-4 py-3 font-semibold">Appointment</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {filteredLeads.map((lead) => (
                            <tr
                              key={lead.id}
                              onClick={() => setSelectedLeadId(lead.id)}
                              className={`cursor-pointer transition-colors ${
                                selectedLeadId === lead.id
                                  ? 'bg-[#2563EB]/10'
                                  : 'hover:bg-slate-50'
                              }`}
                            >
                              <td className="px-4 py-3">
                                <p className="font-semibold text-[#071426]">
                                  {lead.firstName} {lead.lastName}
                                </p>
                                <p className="text-[11px] text-slate-500">
                                  {lead.companyName || lead.email} ·{' '}
                                  <span className="font-mono">{lead.leadCode}</span>
                                </p>
                              </td>
                              <td className="px-4 py-3 text-slate-600">{lead.industry}</td>
                              <td className="px-4 py-3 font-semibold capitalize">
                                <span
                                  className={
                                    lead.temperature === 'hot'
                                      ? 'text-red-700'
                                      : lead.temperature === 'warm'
                                        ? 'text-amber-700'
                                        : 'text-slate-600'
                                  }
                                >
                                  {lead.temperature}
                                </span>
                              </td>
                              <td className="px-4 py-3 capitalize text-slate-700">
                                {lead.status.replace('_', ' ')}
                              </td>
                              <td className="px-4 py-3 capitalize text-slate-600">
                                {lead.appointmentStatus}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* Selected Lead Editor */}
                <div className="xl:col-span-5 bg-white border border-slate-200 rounded-xl p-6">
                  {selectedLead ? (
                    <div className="space-y-5 text-sm">
                      <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-200">
                        <div>
                          <p className="font-mono text-xs text-slate-500">{selectedLead.leadCode}</p>
                          <h2 className="font-display text-lg font-bold text-[#071426]">
                            {selectedLead.firstName} {selectedLead.lastName}
                          </h2>
                          <p className="text-xs text-slate-600">
                            {selectedLead.companyName || 'No company provided'} ·{' '}
                            {selectedLead.industry}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => void handleDeleteLead(selectedLead.id)}
                          aria-label="Delete lead"
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-[#F8FAFC] p-4 rounded-lg border border-slate-200">
                        <div>
                          <span className="text-slate-500 block">Phone</span>
                          <span className="font-mono text-[#071426]">{selectedLead.phone}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Email</span>
                          <span className="text-[#071426] break-all">{selectedLead.email}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Preferred Contact</span>
                          <span className="capitalize">{selectedLead.preferredContactMethod}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Requested Slot</span>
                          <span>
                            {selectedLead.preferredDate || 'None'}{' '}
                            {selectedLead.preferredTime ? `(${selectedLead.preferredTime})` : ''}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Promotional Consent</span>
                          <span>{selectedLead.marketingConsent ? 'Opted In' : 'Not Opted In'}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Source Page</span>
                          <span className="font-mono">{selectedLead.sourcePage}</span>
                        </div>
                      </div>

                      {selectedLead.interestedServices.length > 0 && (
                        <div className="text-xs">
                          <span className="font-semibold text-[#071426] block mb-1">
                            Interested Services
                          </span>
                          <p className="text-slate-600">
                            {selectedLead.interestedServices.join(' · ')}
                          </p>
                        </div>
                      )}

                      {selectedLead.primaryChallenge && (
                        <div className="text-xs">
                          <span className="font-semibold text-[#071426] block mb-1">
                            Primary Challenge
                          </span>
                          <p className="text-slate-600 leading-relaxed">
                            {selectedLead.primaryChallenge}
                          </p>
                        </div>
                      )}

                      {/* Editable Lead Controls */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200">
                        <div>
                          <label className="block text-xs font-semibold text-[#071426] mb-1">
                            Classification
                          </label>
                          <select
                            value={selectedLead.temperature}
                            disabled={savingLead}
                            onChange={(e) =>
                              void handleUpdateLeadField(selectedLead.id, {
                                temperature: e.target.value as StoredLead['temperature'],
                              })
                            }
                            className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
                          >
                            <option value="unclassified">Unclassified</option>
                            <option value="hot">Hot</option>
                            <option value="warm">Warm</option>
                            <option value="cold">Cold</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#071426] mb-1">
                            Lead Status
                          </label>
                          <select
                            value={selectedLead.status}
                            disabled={savingLead}
                            onChange={(e) =>
                              void handleUpdateLeadField(selectedLead.id, {
                                status: e.target.value as StoredLead['status'],
                              })
                            }
                            className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="qualified">Qualified</option>
                            <option value="proposal_sent">Proposal Sent</option>
                            <option value="converted">Converted</option>
                            <option value="archived">Archived</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#071426] mb-1">
                            Appointment Status
                          </label>
                          <select
                            value={selectedLead.appointmentStatus}
                            disabled={savingLead}
                            onChange={(e) =>
                              void handleUpdateLeadField(selectedLead.id, {
                                appointmentStatus: e.target
                                  .value as StoredLead['appointmentStatus'],
                              })
                            }
                            className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
                          >
                            <option value="none">None</option>
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="rescheduled">Rescheduled</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#071426] mb-1">
                            Follow-Up Date
                          </label>
                          <input
                            type="date"
                            value={selectedLead.followUpDate}
                            onChange={(e) =>
                              void handleUpdateLeadField(selectedLead.id, {
                                followUpDate: e.target.value,
                              })
                            }
                            className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#071426] mb-1">
                          Internal Notes
                        </label>
                        <textarea
                          rows={3}
                          defaultValue={selectedLead.internalNotes}
                          key={selectedLead.id}
                          onBlur={(e) => {
                            if (e.target.value !== selectedLead.internalNotes) {
                              void handleUpdateLeadField(selectedLead.id, {
                                internalNotes: e.target.value,
                              });
                            }
                          }}
                          placeholder="Add private notes (saves automatically when you click outside)..."
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="py-12 text-center text-xs text-slate-500">
                      Select a lead from the table to inspect contact details, update status or
                      appointment confirmation, assign follow-up dates, and add internal notes.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: VIDEO REQUESTS & WAITLIST */}
          {activeTab === 'requests' && (
            <div className="space-y-8">
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#071426]">
                  AI Video Project Requests ({videoRequests.length})
                </h2>
                {videoRequests.length === 0 ? (
                  <p className="text-sm text-slate-500">No video project requests submitted yet.</p>
                ) : (
                  <div className="space-y-4">
                    {videoRequests.map((vr) => (
                      <div
                        key={vr.id}
                        className="p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] space-y-3 text-xs"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="font-mono text-slate-500">{vr.requestCode}</p>
                            <p className="font-display text-base font-bold text-[#071426]">
                              {vr.businessName} — {vr.videoType} ({vr.videoDuration})
                            </p>
                            <p className="text-slate-600 mt-0.5">
                              {vr.customerName} · {vr.email} · {vr.phone} · Platform:{' '}
                              {vr.preferredPlatform}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <select
                              value={vr.status}
                              onChange={async (e) => {
                                const newStatus = e.target.value as StoredVideoRequest['status'];
                                await updateVideoRequestAdmin(vr.id, { status: newStatus });
                                setVideoRequests((prev) =>
                                  prev.map((item) =>
                                    item.id === vr.id ? { ...item, status: newStatus } : item
                                  )
                                );
                              }}
                              className="px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                            >
                              <option value="new">New</option>
                              <option value="reviewing">Reviewing</option>
                              <option value="quoted">Quoted</option>
                              <option value="in_production">In Production</option>
                              <option value="completed">Completed</option>
                              <option value="archived">Archived</option>
                            </select>
                            <button
                              type="button"
                              onClick={async () => {
                                await deleteVideoRequestAdmin(vr.id);
                                setVideoRequests((prev) => prev.filter((item) => item.id !== vr.id));
                              }}
                              aria-label="Delete video request"
                              className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <p className="text-slate-700 leading-relaxed">{vr.projectDescription}</p>
                        <p className="text-slate-500">
                          Audience: {vr.targetAudience}
                          {vr.desiredCompletionDate ? ` · Target Date: ${vr.desiredCompletionDate}` : ''}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#071426]">
                  AI Products Waitlist Entries ({waitlistEntries.length})
                </h2>
                {waitlistEntries.length === 0 ? (
                  <p className="text-sm text-slate-500">No waitlist registrations recorded yet.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#F8FAFC] border-b border-slate-200">
                        <tr>
                          <th className="px-3 py-2.5 font-semibold">Product</th>
                          <th className="px-3 py-2.5 font-semibold">Contact</th>
                          <th className="px-3 py-2.5 font-semibold">Notes</th>
                          <th className="px-3 py-2.5 font-semibold">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {waitlistEntries.map((entry) => (
                          <tr key={entry.id}>
                            <td className="px-3 py-2.5 font-semibold text-[#071426]">
                              {entry.productName}
                            </td>
                            <td className="px-3 py-2.5 text-slate-600">
                              {entry.fullName} ({entry.companyName || 'N/A'}) · {entry.email}
                            </td>
                            <td className="px-3 py-2.5 text-slate-600">{entry.notes || '—'}</td>
                            <td className="px-3 py-2.5">
                              <button
                                type="button"
                                onClick={async () => {
                                  await deleteWaitlistEntryAdmin(entry.id);
                                  setWaitlistEntries((prev) =>
                                    prev.filter((w) => w.id !== entry.id)
                                  );
                                }}
                                className="text-red-600 hover:underline cursor-pointer"
                              >
                                Remove
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: SERVICES, PRODUCTS & PRICING */}
          {activeTab === 'catalog' && <AdminCatalogPanel />}

          {/* TAB 4: ARTICLES, PORTFOLIO VIDEOS, TESTIMONIALS & LEGAL */}
          {activeTab === 'content' && <AdminContentPanel />}

          {/* TAB 5: CONTACT SETTINGS & INTEGRATIONS */}
          {activeTab === 'settings' && <AdminSettingsPanel />}
        </div>
      </main>
    </div>
  );
};
