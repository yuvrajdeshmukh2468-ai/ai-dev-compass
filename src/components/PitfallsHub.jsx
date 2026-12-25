import React, { useState } from 'react';
import { Check, Copy, Sparkles } from 'lucide-react';
import { GOLDEN_PROMPT_TEMPLATE, PITFALLS } from '../data/pitfalls';

export default function PitfallsHub() {
  const [copied, setCopied] = useState(false);

  async function copyTemplate() {
    try {
      await navigator.clipboard.writeText(GOLDEN_PROMPT_TEMPLATE);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <section className="section" aria-labelledby="pitfalls-heading">
      <div className="section-header">
        <div>
          <h2 id="pitfalls-heading" className="section-title">
            First-Timer Fixes &amp; Prompt Playbook
          </h2>
          <p className="section-desc">
            The six issues almost every developer hits once when building websites, apps, or games
            with AI—and the simple habits that prevent them.
          </p>
        </div>
      </div>

      <div className="panel" style={{ marginBottom: 20 }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <div>
            <div className="option-label" style={{ marginBottom: 4 }}>
              <Sparkles size={13} color="var(--accent)" />
              Reusable Prompt Template
            </div>
            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>
              Copy this structure before asking an AI to write or fix code
            </h3>
          </div>
          <button type="button" className="btn btn-sm btn-primary" onClick={copyTemplate}>
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied Template' : 'Copy Template'}
          </button>
        </div>

        <div className="code-block" style={{ marginTop: 14 }}>
          <code>{GOLDEN_PROMPT_TEMPLATE}</code>
        </div>
      </div>

      <div className="grid-2">
        {PITFALLS.map((item) => (
          <article key={item.id} className="tool-card">
            <div className="tool-head">
              <div>
                <div className="tool-maker" style={{ marginTop: 0, marginBottom: 4 }}>
                  {item.category}
                </div>
                <h3 className="tool-name">{item.title}</h3>
              </div>
              <span
                className={`badge ${
                  item.impact === 'Critical'
                    ? 'badge-warn'
                    : item.impact === 'High'
                      ? 'badge-paid'
                      : 'badge-freemium'
                }`}
              >
                {item.impact} Impact
              </span>
            </div>

            <p className="tool-summary">
              <strong style={{ color: 'var(--text)' }}>Why it hurts:</strong> {item.symptom}
            </p>
            <p className="tool-summary">
              <strong style={{ color: 'var(--emerald)' }}>Fix:</strong> {item.fix}
            </p>

            <div className="compare-prompts">
              <div className="prompt-box bad">
                <div className="prompt-label">Instead of</div>
                <div>{item.badPrompt}</div>
              </div>
              <div className="prompt-box good">
                <div className="prompt-label">Do this</div>
                <div>{item.goodPrompt}</div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
