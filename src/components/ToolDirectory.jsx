import React, { useMemo, useState } from 'react';
import { ExternalLink, Scale, Search, X } from 'lucide-react';
import { AI_TOOLS, CATEGORIES, TASK_GOALS } from '../data/aiTools';

function pricingBadgeClass(pricing) {
  if (pricing === 'free') return 'badge badge-free';
  if (pricing === 'paid') return 'badge badge-paid';
  return 'badge badge-freemium';
}

export default function ToolDirectory({ initialTask = 'all' }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [pricingFilter, setPricingFilter] = useState('all');
  const [taskFilter, setTaskFilter] = useState(initialTask);
  const [compareIds, setCompareIds] = useState([]);
  const [showCompare, setShowCompare] = useState(false);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AI_TOOLS.filter((tool) => {
      if (category !== 'All' && tool.category !== category) return false;
      if (pricingFilter !== 'all' && tool.pricing !== pricingFilter) return false;
      if (taskFilter !== 'all' && !tool.tasks.includes(taskFilter)) return false;
      if (!q) return true;
      const haystack = [
        tool.name,
        tool.maker,
        tool.category,
        tool.summary,
        ...tool.bestFor,
        ...tool.strengths,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, category, pricingFilter, taskFilter]);

  const comparedTools = useMemo(
    () => AI_TOOLS.filter((t) => compareIds.includes(t.id)),
    [compareIds]
  );

  function toggleCompare(id) {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  }

  return (
    <section className="section" aria-labelledby="directory-heading">
      <div className="section-header">
        <div>
          <h2 id="directory-heading" className="section-title">
            AI Tool &amp; Model Directory
          </h2>
          <p className="section-desc">
            Filter by what you are building, pricing, or category. Select up to 3 tools to compare
            strengths and honest watch-outs side by side.
          </p>
        </div>
        <span className="badge badge-tag">
          Showing {filteredTools.length} of {AI_TOOLS.length}
        </span>
      </div>

      <div className="filter-bar">
        <div className="search-wrap">
          <Search size={16} className="search-icon" aria-hidden="true" />
          <input
            type="search"
            className="search-input"
            placeholder="Search models, IDEs, 3D tools, debugging..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search AI tools"
          />
        </div>

        <select
          className="filter-select"
          value={taskFilter}
          onChange={(e) => setTaskFilter(e.target.value)}
          aria-label="Filter by task"
        >
          <option value="all">All Tasks</option>
          {TASK_GOALS.map((g) => (
            <option key={g.id} value={g.id}>
              {g.label}
            </option>
          ))}
        </select>

        <select
          className="filter-select"
          value={pricingFilter}
          onChange={(e) => setPricingFilter(e.target.value)}
          aria-label="Filter by pricing"
        >
          <option value="all">All Pricing</option>
          <option value="free">Free Only</option>
          <option value="freemium">Freemium</option>
          <option value="paid">Paid</option>
        </select>
      </div>

      <div className="chip-grid" style={{ marginBottom: 20 }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`choice-chip ${category === cat ? 'selected' : ''}`}
            onClick={() => setCategory(cat)}
            style={{ padding: '7px 12px', fontSize: '0.82rem' }}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredTools.length === 0 ? (
        <div className="panel" style={{ textAlign: 'center', padding: 40 }}>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
            No tools match those filters. Try clearing your search or choosing &ldquo;All Tasks&rdquo;.
          </p>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ marginTop: 14 }}
            onClick={() => {
              setQuery('');
              setCategory('All');
              setPricingFilter('all');
              setTaskFilter('all');
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid-3">
          {filteredTools.map((tool) => {
            const isCompared = compareIds.includes(tool.id);
            return (
              <article
                key={tool.id}
                className={`tool-card ${isCompared ? 'compared' : ''}`}
              >
                <div className="tool-head">
                  <div>
                    <h3 className="tool-name">{tool.name}</h3>
                    <div className="tool-maker">
                      {tool.maker} · {tool.category}
                    </div>
                  </div>
                  <span className={pricingBadgeClass(tool.pricing)}>
                    {tool.pricing === 'free' ? 'Free' : tool.pricing === 'paid' ? 'Paid' : 'Freemium'}
                  </span>
                </div>

                <p className="tool-summary">{tool.summary}</p>

                <div className="tag-row">
                  {tool.bestFor.slice(0, 3).map((tag) => (
                    <span key={tag} className="badge badge-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="watchout-box">
                  <strong>Watch out:</strong> {tool.watchOut}
                </div>

                <div className="tool-footer">
                  <button
                    type="button"
                    className={`btn btn-sm ${isCompared ? 'btn-primary' : 'btn-ghost'}`}
                    onClick={() => toggleCompare(tool.id)}
                  >
                    <Scale size={13} aria-hidden="true" />
                    {isCompared ? 'Selected' : 'Compare'}
                  </button>

                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-sm btn-secondary"
                  >
                    Visit
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {comparedTools.length > 0 && (
        <div className="compare-tray" role="region" aria-label="Tool comparison tray">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
              Compare ({comparedTools.length}/3):
            </span>
            {comparedTools.map((t) => (
              <span key={t.id} className="badge badge-freemium">
                {t.name}
                <button
                  type="button"
                  onClick={() => toggleCompare(t.id)}
                  aria-label={`Remove ${t.name}`}
                  style={{
                    border: 0,
                    background: 'transparent',
                    color: 'inherit',
                    cursor: 'pointer',
                    padding: 0,
                    display: 'inline-flex',
                  }}
                >
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className="btn btn-sm btn-ghost"
              onClick={() => setCompareIds([])}
            >
              Clear
            </button>
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={() => setShowCompare(true)}
            >
              Side-by-Side View
            </button>
          </div>
        </div>
      )}

      {showCompare && (
        <div
          className="compare-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Compare AI tools"
          onClick={() => setShowCompare(false)}
        >
          <div className="compare-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h3 className="section-title" style={{ fontSize: '1.2rem' }}>
                Side-by-Side Comparison
              </h3>
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                onClick={() => setShowCompare(false)}
              >
                <X size={15} /> Close
              </button>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table className="compare-table">
                <thead>
                  <tr>
                    <th>Criteria</th>
                    {comparedTools.map((t) => (
                      <th key={t.id} style={{ color: 'var(--text)', width: 'auto' }}>
                        {t.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th>Category</th>
                    {comparedTools.map((t) => (
                      <td key={t.id}>{t.category}</td>
                    ))}
                  </tr>
                  <tr>
                    <th>Pricing</th>
                    {comparedTools.map((t) => (
                      <td key={t.id}>{t.priceLabel}</td>
                    ))}
                  </tr>
                  <tr>
                    <th>Context</th>
                    {comparedTools.map((t) => (
                      <td key={t.id}>{t.contextWindow}</td>
                    ))}
                  </tr>
                  <tr>
                    <th>Best For</th>
                    {comparedTools.map((t) => (
                      <td key={t.id}>{t.bestFor.join(', ')}</td>
                    ))}
                  </tr>
                  <tr>
                    <th>Watch Out</th>
                    {comparedTools.map((t) => (
                      <td key={t.id}>{t.watchOut}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
