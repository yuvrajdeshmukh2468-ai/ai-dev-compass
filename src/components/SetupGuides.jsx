import React, { useEffect, useState } from 'react';
import { Check, Copy, Download, FileCode2, RotateCcw } from 'lucide-react';
import { SETUP_TRACKS } from '../data/setupGuides';
import { STARTER_TEMPLATES } from '../data/starterTemplates';

const STORAGE_KEY = 'ai-dev-compass-progress-v1';

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export default function SetupGuides({ activeTrackId, onSelectTrack }) {
  const [os, setOs] = useState('windows');
  const [doneMap, setDoneMap] = useState(loadProgress);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(doneMap));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [doneMap]);

  const currentTrack =
    SETUP_TRACKS.find((t) => t.id === activeTrackId) || SETUP_TRACKS[0];
  const starterTemplate = STARTER_TEMPLATES[currentTrack.id];

  function downloadTemplate(template) {
    const blob = new Blob([template.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = template.filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  const completedCount = currentTrack.steps.filter((s) => doneMap[s.id]).length;
  const pct = Math.round((completedCount / currentTrack.steps.length) * 100);

  function toggleStep(stepId) {
    setDoneMap((prev) => ({ ...prev, [stepId]: !prev[stepId] }));
  }

  function resetCurrentTrack() {
    setDoneMap((prev) => {
      const next = { ...prev };
      currentTrack.steps.forEach((s) => {
        delete next[s.id];
      });
      return next;
    });
  }

  async function copyCommand(id, text) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1500);
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <section className="section" aria-labelledby="guides-heading">
      <div className="section-header">
        <div>
          <h2 id="guides-heading" className="section-title">
            Interactive Setup Blueprints
          </h2>
          <p className="section-desc">
            Step-by-step setup checklists with OS-specific commands so you can go from blank folder
            to running project without hitting common first-day errors.
          </p>
        </div>

        <div className="os-toggle" role="group" aria-label="Operating system commands">
          {[
            { id: 'windows', label: 'Windows' },
            { id: 'mac', label: 'macOS' },
            { id: 'linux', label: 'Linux' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              className={`os-btn ${os === item.id ? 'active' : ''}`}
              onClick={() => setOs(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="guide-layout">
        <div className="track-list" role="tablist" aria-label="Setup tracks">
          {SETUP_TRACKS.map((track) => {
            const done = track.steps.filter((s) => doneMap[s.id]).length;
            const trackPct = Math.round((done / track.steps.length) * 100);
            const active = track.id === currentTrack.id;
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`track-btn ${active ? 'active' : ''}`}
                onClick={() => onSelectTrack(track.id)}
              >
                <strong style={{ fontSize: '0.94rem' }}>{track.title}</strong>
                <div className="track-meta">
                  <span>{track.timeEstimate}</span>
                  <span>
                    {done}/{track.steps.length} done
                  </span>
                </div>
                <div className="progress-bar" aria-hidden="true">
                  <div className="progress-fill" style={{ width: `${trackPct}%` }} />
                </div>
              </button>
            );
          })}
        </div>

        <div className="panel">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: 12,
              paddingBottom: 16,
              borderBottom: '1px solid var(--border)',
            }}
          >
            <div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                <span className="badge badge-freemium">{currentTrack.level}</span>
                <span className="badge badge-tag">{currentTrack.timeEstimate}</span>
              </div>
              <h3 className="section-title" style={{ fontSize: '1.3rem' }}>
                {currentTrack.title}
              </h3>
              <p className="section-desc" style={{ marginTop: 4 }}>
                {currentTrack.subtitle}
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="badge badge-free">{pct}% complete</span>
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                onClick={resetCurrentTrack}
                title="Reset progress for this track"
              >
                <RotateCcw size={13} /> Reset
              </button>
            </div>
          </div>

          {starterTemplate && (
            <div
              className="stack-card"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                marginTop: 14,
                borderColor: 'rgba(56, 189, 248, 0.28)',
                background: 'rgba(56, 189, 248, 0.05)',
              }}
            >
              <div style={{ minWidth: 220, flex: 1 }}>
                <div className="stack-role" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <FileCode2 size={13} aria-hidden="true" />
                  Starter Template: {starterTemplate.filename}
                </div>
                <p className="stack-why" style={{ marginTop: 4 }}>
                  {starterTemplate.description}
                </p>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className="btn btn-sm btn-ghost"
                  onClick={() => copyCommand(`tpl-${currentTrack.id}`, starterTemplate.content)}
                >
                  {copiedId === `tpl-${currentTrack.id}` ? (
                    <Check size={13} color="var(--emerald)" />
                  ) : (
                    <Copy size={13} />
                  )}
                  {copiedId === `tpl-${currentTrack.id}` ? 'Copied' : 'Copy'}
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  onClick={() => downloadTemplate(starterTemplate)}
                >
                  <Download size={13} aria-hidden="true" />
                  {starterTemplate.label}
                </button>
              </div>
            </div>
          )}

          {currentTrack.steps.map((step, index) => {
            const isDone = Boolean(doneMap[step.id]);
            const cmd = step.commands[os] || step.commands.windows;
            const isCopied = copiedId === step.id;
            return (
              <div key={step.id} className={`step-card ${isDone ? 'done' : ''}`}>
                <button
                  type="button"
                  className={`step-check ${isDone ? 'checked' : ''}`}
                  onClick={() => toggleStep(step.id)}
                  aria-label={`Mark step ${index + 1} as ${isDone ? 'incomplete' : 'complete'}`}
                >
                  {isDone && <Check size={14} strokeWidth={3} />}
                </button>

                <div className="step-body">
                  <h4 className="step-title">
                    {index + 1}. {step.title}
                  </h4>
                  <p className="step-desc">{step.description}</p>

                  <div className="code-block">
                    <code>{cmd}</code>
                    <button
                      type="button"
                      className="btn btn-sm btn-ghost"
                      onClick={() => copyCommand(step.id, cmd)}
                      style={{ flexShrink: 0, padding: '4px 8px' }}
                    >
                      {isCopied ? <Check size={13} color="var(--emerald)" /> : <Copy size={13} />}
                      {isCopied ? 'Copied' : 'Copy'}
                    </button>
                  </div>

                  <div className="pitfall-tip">
                    <strong>Avoid this snag:</strong> {step.pitfall}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
