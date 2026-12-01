import React, { useState } from 'react';
import { Plus, Save, Trash2 } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import {
  deletePortfolioVideoAdmin,
  deleteTestimonialAdmin,
  saveBlogArticleAdmin,
  savePortfolioVideoAdmin,
  savePublicContentSection,
  saveTestimonialAdmin,
} from '../../lib/firestoreApi';
import type { LegalDocsConfig } from '../../data/marketplaceData';

export const AdminContentPanel: React.FC = () => {
  const { portfolioVideos, verifiedTestimonials, articles, legalDocs, refreshPublicContent } =
    useSite();
  const [notice, setNotice] = useState<string | null>(null);

  // Portfolio video draft
  const [vidTitle, setVidTitle] = useState('');
  const [vidCat, setVidCat] = useState('Business Commercial');
  const [vidEmbed, setVidEmbed] = useState('');
  const [vidDuration, setVidDuration] = useState('30s');
  const [vidDesc, setVidDesc] = useState('');

  // Blog article draft
  const [artTitle, setArtTitle] = useState('');
  const [artSlug, setArtSlug] = useState('');
  const [artCategory, setArtCategory] = useState('AI Fundamentals');
  const [artExcerpt, setArtExcerpt] = useState('');
  const [artContent, setArtContent] = useState('');

  // Verified testimonial draft
  const [testAuthor, setTestAuthor] = useState('');
  const [testRole, setTestRole] = useState('');
  const [testCompany, setTestCompany] = useState('');
  const [testQuote, setTestQuote] = useState('');
  const [testVerified, setTestVerified] = useState(true);

  // Legal docs draft
  const [legalDraft, setLegalDraft] = useState<LegalDocsConfig>(legalDocs);

  const handleAddPortfolioVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vidTitle.trim() || !vidDesc.trim()) return;
    try {
      await savePortfolioVideoAdmin(
        `vid_${Date.now()}`,
        {
          title: vidTitle.trim(),
          category: vidCat.trim(),
          description: vidDesc.trim(),
          embedUrl: vidEmbed.trim(),
          thumbnailUrl: '',
          duration: vidDuration.trim(),
          published: true,
        },
        true
      );
      setVidTitle('');
      setVidEmbed('');
      setVidDesc('');
      await refreshPublicContent();
      setNotice('Portfolio video published to /ai-video-generation.');
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Failed to publish portfolio video.');
    }
  };

  const handlePublishArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanSlug = (artSlug || artTitle)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 100);

    if (!cleanSlug || artTitle.trim().length < 5 || artContent.trim().length < 50) {
      setNotice('Please provide a title, slug, excerpt, and at least 50 characters of content.');
      return;
    }

    try {
      await saveBlogArticleAdmin(cleanSlug, {
        slug: cleanSlug,
        title: artTitle.trim(),
        category: artCategory.trim(),
        excerpt: artExcerpt.trim() || artContent.trim().slice(0, 180),
        content: artContent.trim(),
        readTime: '5 min read',
        relatedServiceSlug: '/ai-services',
        featured: false,
        published: true,
        publishedDate: new Date().toISOString().split('T')[0],
      });
      setArtTitle('');
      setArtSlug('');
      setArtExcerpt('');
      setArtContent('');
      await refreshPublicContent();
      setNotice(`Article published at /resources/${cleanSlug}.`);
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Failed to publish article.');
    }
  };

  const handleAddTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testAuthor.trim() || !testCompany.trim() || testQuote.trim().length < 20) {
      setNotice('Enter author name, company, and a quote of at least 20 characters.');
      return;
    }
    try {
      await saveTestimonialAdmin(
        `test_${Date.now()}`,
        {
          authorName: testAuthor.trim(),
          role: testRole.trim() || 'Business Owner',
          companyName: testCompany.trim(),
          quote: testQuote.trim(),
          serviceUsed: '',
          verified: testVerified,
        },
        true
      );
      setTestAuthor('');
      setTestRole('');
      setTestCompany('');
      setTestQuote('');
      await refreshPublicContent();
      setNotice('Verified customer testimonial saved.');
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Failed to save testimonial.');
    }
  };

  const handleSaveLegalDocs = async () => {
    try {
      await savePublicContentSection(
        'legal_docs',
        legalDraft as unknown as Record<string, unknown>
      );
      await refreshPublicContent();
      setNotice('Legal document drafts updated.');
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Failed to save legal documents.');
    }
  };

  return (
    <div className="space-y-8">
      {notice && (
        <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-xs font-medium text-[#071426]">
          {notice}
        </div>
      )}

      {/* 1. Video Portfolio Upload / Embed */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5 text-xs">
        <div>
          <h2 className="font-display text-lg font-bold text-[#071426]">
            AI Video Portfolio Manager ({portfolioVideos.length} Published)
          </h2>
          <p className="text-slate-500 mt-0.5">
            Embed approved YouTube, Vimeo, or Loom videos on /ai-video-generation.
          </p>
        </div>

        <form onSubmit={handleAddPortfolioVideo} className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
          <input
            type="text"
            placeholder="Video Title *"
            value={vidTitle}
            onChange={(e) => setVidTitle(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-300 rounded-lg"
          />
          <input
            type="text"
            placeholder="Category (e.g., Business Commercial)"
            value={vidCat}
            onChange={(e) => setVidCat(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-300 rounded-lg"
          />
          <input
            type="url"
            placeholder="HTTPS Embed URL (YouTube / Vimeo / Loom)"
            value={vidEmbed}
            onChange={(e) => setVidEmbed(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-300 rounded-lg"
          />
          <input
            type="text"
            placeholder="Duration (e.g., 30s)"
            value={vidDuration}
            onChange={(e) => setVidDuration(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-300 rounded-lg"
          />
          <textarea
            rows={2}
            placeholder="Short description *"
            value={vidDesc}
            onChange={(e) => setVidDesc(e.target.value)}
            className="sm:col-span-2 px-3 py-2 bg-white border border-slate-300 rounded-lg"
          />
          <div className="sm:col-span-2 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 font-semibold text-white bg-[#2563EB] rounded-lg cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Publish Portfolio Video
            </button>
          </div>
        </form>

        {portfolioVideos.length > 0 && (
          <div className="divide-y divide-slate-100">
            {portfolioVideos.map((v) => (
              <div key={v.id} className="py-2.5 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-[#071426]">{v.title}</p>
                  <p className="text-slate-500">
                    {v.category} · {v.duration}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await deletePortfolioVideoAdmin(v.id);
                    await refreshPublicContent();
                  }}
                  className="text-red-600 p-1.5 hover:bg-red-50 rounded-lg cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 2. Blog Articles Publisher */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5 text-xs">
        <h2 className="font-display text-lg font-bold text-[#071426]">
          Publish New Resource Article ({articles.length} Total)
        </h2>
        <form onSubmit={handlePublishArticle} className="space-y-3 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              placeholder="Article Title *"
              value={artTitle}
              onChange={(e) => setArtTitle(e.target.value)}
              className="px-3 py-2 bg-white border border-slate-300 rounded-lg"
            />
            <input
              type="text"
              placeholder="URL Slug (auto-generated if blank)"
              value={artSlug}
              onChange={(e) => setArtSlug(e.target.value)}
              className="px-3 py-2 bg-white border border-slate-300 rounded-lg"
            />
            <input
              type="text"
              placeholder="Category"
              value={artCategory}
              onChange={(e) => setArtCategory(e.target.value)}
              className="px-3 py-2 bg-white border border-slate-300 rounded-lg"
            />
          </div>
          <input
            type="text"
            placeholder="Meta Excerpt / Summary"
            value={artExcerpt}
            onChange={(e) => setArtExcerpt(e.target.value)}
            className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg"
          />
          <textarea
            rows={4}
            placeholder="Article body (separate paragraphs with blank lines, use ## for section headings) *"
            value={artContent}
            onChange={(e) => setArtContent(e.target.value)}
            className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 font-semibold text-white bg-[#2563EB] rounded-lg cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Publish Article
            </button>
          </div>
        </form>
      </div>

      {/* 3. Verified Testimonials Manager */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5 text-xs">
        <div>
          <h2 className="font-display text-lg font-bold text-[#071426]">
            Verified Customer Testimonials ({verifiedTestimonials.length})
          </h2>
          <p className="text-slate-500 mt-0.5">
            Testimonials appear publicly only after explicit administrator verification.
          </p>
        </div>

        <form onSubmit={handleAddTestimonial} className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
          <input
            type="text"
            placeholder="Client Name *"
            value={testAuthor}
            onChange={(e) => setTestAuthor(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-300 rounded-lg"
          />
          <input
            type="text"
            placeholder="Role / Title"
            value={testRole}
            onChange={(e) => setTestRole(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-300 rounded-lg"
          />
          <input
            type="text"
            placeholder="Company Name *"
            value={testCompany}
            onChange={(e) => setTestCompany(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-300 rounded-lg"
          />
          <textarea
            rows={2}
            placeholder="Verified customer quote (min 20 chars) *"
            value={testQuote}
            onChange={(e) => setTestQuote(e.target.value)}
            className="sm:col-span-3 px-3 py-2 bg-white border border-slate-300 rounded-lg"
          />
          <div className="sm:col-span-3 flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={testVerified}
                onChange={(e) => setTestVerified(e.target.checked)}
              />
              <span>Verified authentic customer testimonial (publish on homepage)</span>
            </label>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 font-semibold text-white bg-[#2563EB] rounded-lg cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Save Testimonial
            </button>
          </div>
        </form>

        {verifiedTestimonials.length > 0 && (
          <div className="divide-y divide-slate-100">
            {verifiedTestimonials.map((t) => (
              <div key={t.id} className="py-2.5 flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-[#071426]">
                    {t.authorName} · {t.companyName}
                  </p>
                  <p className="text-slate-600 line-clamp-1">{t.quote}</p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await deleteTestimonialAdmin(t.id);
                    await refreshPublicContent();
                  }}
                  className="text-red-600 p-1.5 hover:bg-red-50 rounded-lg cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 4. Legal Documents Draft Editor */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 text-xs">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-[#071426]">
              Legal Document Drafts
            </h2>
            <p className="text-slate-500">
              Review, edit, and mark Privacy Policy, Terms, Accessibility, and Communication
              Preferences as published after legal review.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void handleSaveLegalDocs()}
            className="inline-flex items-center gap-1.5 px-4 py-2 font-semibold text-white bg-[#2563EB] rounded-lg cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            Save Legal Docs
          </button>
        </div>

        {(
          [
            ['privacyPolicy', 'Privacy Policy'],
            ['termsConditions', 'Terms & Conditions'],
            ['accessibility', 'Accessibility Statement'],
            ['communicationPreferences', 'Communication Preferences'],
          ] as const
        ).map(([key, label]) => (
          <div key={key} className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[#071426]">{label}</span>
              <select
                value={legalDraft[key].status}
                onChange={(e) =>
                  setLegalDraft({
                    ...legalDraft,
                    [key]: {
                      ...legalDraft[key],
                      status: e.target.value as 'draft_pending_review' | 'published',
                      lastUpdated: new Date().toISOString().split('T')[0],
                    },
                  })
                }
                className="px-2.5 py-1 bg-white border border-slate-300 rounded-md"
              >
                <option value="draft_pending_review">Draft Pending Review</option>
                <option value="published">Published</option>
              </select>
            </div>
            <textarea
              rows={3}
              value={legalDraft[key].body}
              onChange={(e) =>
                setLegalDraft({
                  ...legalDraft,
                  [key]: {
                    ...legalDraft[key],
                    body: e.target.value,
                    lastUpdated: new Date().toISOString().split('T')[0],
                  },
                })
              }
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg font-mono text-[11px]"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
