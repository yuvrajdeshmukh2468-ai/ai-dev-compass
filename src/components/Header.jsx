import React from 'react';
import { Compass, Sparkles, Layers, BookOpen, ShieldAlert, ShieldCheck } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'matcher', label: 'Stack Matcher', icon: Sparkles },
  { id: 'directory', label: 'AI Tools', icon: Layers },
  { id: 'guides', label: 'Setup Guides', icon: BookOpen },
  { id: 'pitfalls', label: 'First-Timer Fixes', icon: ShieldAlert },
  { id: 'lessons', label: 'Ship Safely', icon: ShieldCheck },
];

export default function Header({ activeTab, onSelectTab }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          href="#top"
          className="brand"
          onClick={(e) => {
            e.preventDefault();
            onSelectTab('matcher');
          }}
        >
          <span className="brand-mark" aria-hidden="true">
            <Compass size={19} />
          </span>
          <span>AI Dev Compass</span>
        </a>

        <nav className="nav-tabs" aria-label="Primary navigation">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`nav-tab ${activeTab === id ? 'active' : ''}`}
              onClick={() => onSelectTab(id)}
              aria-current={activeTab === id ? 'page' : undefined}
            >
              <Icon size={15} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <span className="header-badge" title="Progress saves locally in your browser">
          ● Free &amp; Open Guide
        </span>
      </div>
    </header>
  );
}
