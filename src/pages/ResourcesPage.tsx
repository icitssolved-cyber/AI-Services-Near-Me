import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useSite } from '../context/SiteContext';

export const ResourcesHubPage: React.FC = () => {
  usePageSeo('/resources');
  const { articles } = useSite();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Topics');

  const publishedArticles = useMemo(
    () => articles.filter((a) => a.published),
    [articles]
  );

  const categories = useMemo(() => {
    const set = new Set<string>(['All Topics']);
    publishedArticles.forEach((a) => set.add(a.category));
    return Array.from(set);
  }, [publishedArticles]);

  const filtered = useMemo(() => {
    return publishedArticles.filter((article) => {
      const matchesCat =
        selectedCategory === 'All Topics' || article.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [publishedArticles, selectedCategory, searchQuery]);

  const featuredArticles = publishedArticles.filter((a) => a.featured).slice(0, 3);

  return (
    <div>
      <section className="bg-[#071426] text-white py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            surface="dark"
            items={[{ label: 'Home', to: '/' }, { label: 'Resources' }]}
          />
          <div className="max-w-3xl space-y-4">
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
              AI Business Guides &amp; Educational Resources
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Practical, accurate articles written for small and medium-sized business owners—no
              jargon, no inflated claims, and clear next steps for real operations.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      {featuredArticles.length > 0 && !searchQuery && selectedCategory === 'All Topics' && (
        <section className="py-12 bg-[#F1F5F9] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-xl font-bold text-[#071426] mb-6">
              Featured Guides
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredArticles.map((article) => (
                <article
                  key={article.slug}
                  className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <p className="text-xs text-slate-500">
                      <span className="font-semibold text-[#2563EB]">{article.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{article.readTime}</span>
                    </p>
                    <h3 className="font-display text-lg font-bold text-[#071426] mt-2">
                      <Link
                        to={`/resources/${article.slug}`}
                        className="hover:text-[#2563EB] transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">{article.excerpt}</p>
                  </div>
                  <Link
                    to={`/resources/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB]"
                  >
                    Read Article
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Search, Filter & Full Catalog */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#071426] text-white border-[#071426]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-[#2563EB]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <label htmlFor="resource-search" className="sr-only">
                Search articles
              </label>
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="resource-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-10 pr-4 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-12 border border-slate-200 rounded-xl bg-[#F8FAFC]">
              <p className="text-sm text-slate-600">
                No articles matched your search. Try another keyword or clear your filter.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filtered.map((article) => (
                <article
                  key={article.slug}
                  className="rounded-xl border border-slate-200 p-6 hover:border-[#2563EB] transition-colors flex flex-col justify-between gap-4"
                >
                  <div>
                    <p className="text-xs text-slate-500">
                      <span>{article.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="font-mono tabular-nums">{article.publishedDate}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{article.readTime}</span>
                    </p>
                    <h2 className="font-display text-xl font-bold text-[#071426] mt-2">
                      <Link
                        to={`/resources/${article.slug}`}
                        className="hover:text-[#2563EB] transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">{article.excerpt}</p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                    <Link
                      to={`/resources/${article.slug}`}
                      className="font-semibold text-[#2563EB] hover:underline"
                    >
                      Read Full Guide &rarr;
                    </Link>
                    <Link
                      to={article.relatedServiceSlug}
                      className="text-slate-500 hover:text-[#071426]"
                    >
                      Related: {article.relatedServiceLabel}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export const ArticleDetailPage: React.FC = () => {
  const { slug = '' } = useParams();
  const { articles } = useSite();
  const article = articles.find((a) => a.slug === slug);

  usePageSeo(
    `/resources/${slug}`,
    article
      ? { title: `${article.title} | AI Services Near Me`, description: article.excerpt }
      : undefined
  );

  if (!article) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-[#071426]">Article Not Found</h1>
        <Link to="/resources" className="mt-4 inline-block text-sm font-semibold text-[#2563EB]">
          Return to Resources
        </Link>
      </div>
    );
  }

  const blocks = article.content.split('\n\n').filter(Boolean);

  return (
    <div>
      <section className="bg-[#071426] text-white py-14 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            surface="dark"
            items={[
              { label: 'Home', to: '/' },
              { label: 'Resources', to: '/resources' },
              { label: article.title },
            ]}
          />
          <p className="text-xs text-[#00D4FF] font-semibold">
            {article.category} · {article.readTime} · Published {article.publishedDate}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 leading-tight">
            {article.title}
          </h1>
          <p className="text-base text-slate-300 mt-4 leading-relaxed">{article.excerpt}</p>
        </div>
      </section>

      <article className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {blocks.map((block, idx) => {
            if (block.startsWith('## ')) {
              return (
                <h2
                  key={idx}
                  className="font-display text-2xl font-bold text-[#071426] pt-4"
                >
                  {block.replace('## ', '')}
                </h2>
              );
            }
            if (block.includes('\n- ') || block.startsWith('- ')) {
              const lines = block.split('\n');
              const intro = lines[0].startsWith('- ') ? null : lines[0];
              const bullets = lines.filter((l) => l.startsWith('- ')).map((l) => l.slice(2));
              return (
                <div key={idx} className="space-y-3">
                  {intro && <p className="text-base text-slate-700 leading-relaxed">{intro}</p>}
                  <ul className="list-disc pl-6 space-y-2 text-base text-slate-700 leading-relaxed">
                    {bullets.map((b, bIdx) => (
                      <li key={bIdx}>{b.replace(/\*\*/g, '')}</li>
                    ))}
                  </ul>
                </div>
              );
            }
            if (/^\d+\.\s/.test(block)) {
              const items = block.split('\n').filter((l) => /^\d+\.\s/.test(l));
              return (
                <ol
                  key={idx}
                  className="list-decimal pl-6 space-y-2 text-base text-slate-700 leading-relaxed"
                >
                  {items.map((item, iIdx) => (
                    <li key={iIdx}>{item.replace(/^\d+\.\s/, '').replace(/\*\*/g, '')}</li>
                  ))}
                </ol>
              );
            }
            return (
              <p key={idx} className="text-base text-slate-700 leading-relaxed">
                {block}
              </p>
            );
          })}

          {/* Consultation CTA on Every Article */}
          <div className="mt-12 rounded-2xl bg-[#071426] text-white p-8 space-y-4">
            <p className="text-xs font-semibold text-[#00D4FF]">Next Step</p>
            <h2 className="font-display text-2xl font-bold">
              Explore How This Applies to Your Business
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Schedule a free, plain-English consultation with AI Services Near Me (IC Solutions
              Inc.) to review your workflows and identify practical opportunities.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/book-consultation"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors"
              >
                Book a Free AI Consultation
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to={article.relatedServiceSlug}
                className="inline-flex items-center px-5 py-3 text-sm font-semibold text-slate-200 border border-slate-600 rounded-lg hover:bg-white/10 transition-colors"
              >
                Explore {article.relatedServiceLabel}
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};
