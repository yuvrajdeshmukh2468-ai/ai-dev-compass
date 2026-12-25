import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Cpu, Layers, Sparkles, Wrench } from 'lucide-react';
import {
  BUDGET_OPTIONS,
  EXPERIENCE_OPTIONS,
  TASK_GOALS,
  getRecommendedStack,
} from '../data/aiTools';

export default function StackMatcher({ onOpenGuide, onBrowseTools }) {
  const [goal, setGoal] = useState('website');
  const [budget, setBudget] = useState('free');
  const [experience, setExperience] = useState('beginner');

  const recommendation = getRecommendedStack(goal, budget, experience);
  const activeGoal = TASK_GOALS.find((g) => g.id === goal);

  return (
    <section className="section" aria-labelledby="matcher-heading">
      <div className="hero" style={{ paddingTop: 18, paddingBottom: 28 }}>
        <div className="hero-eyebrow">
          <Sparkles size={14} aria-hidden="true" />
          Stop guessing which AI tool to use
        </div>
        <h1 id="matcher-heading">
          Pick the right AI &amp; <span>set up your project</span> in minutes.
        </h1>
        <p className="hero-subtitle">
          Every developer hits the same wall when starting with AI: too many models, outdated setup
          guides, and confusing errors. Answer three quick questions below to get a clean,
          battle-tested stack and step-by-step setup blueprint.
        </p>

        <div className="hero-stats">
          <div className="stat-pill">
            <strong>12</strong> curated AI tools &amp; models
          </div>
          <div className="stat-pill">
            <strong>7</strong> interactive setup tracks
          </div>
          <div className="stat-pill">
            <strong>OS-aware</strong> Windows / Mac / Linux commands
          </div>
        </div>
      </div>

      <div className="matcher-layout">
        <div className="panel">
          <div className="option-group">
            <div className="option-label">1. What are you building?</div>
            <div className="chip-grid" role="group" aria-label="Project goal">
              {TASK_GOALS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`choice-chip ${goal === item.id ? 'selected' : ''}`}
                  onClick={() => setGoal(item.id)}
                  title={item.desc}
                >
                  {goal === item.id && <CheckCircle2 size={14} color="var(--accent)" />}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="option-group">
            <div className="option-label">2. What is your monthly budget?</div>
            <div className="chip-grid" role="group" aria-label="Budget">
              {BUDGET_OPTIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`choice-chip ${budget === item.id ? 'selected' : ''}`}
                  onClick={() => setBudget(item.id)}
                  title={item.desc}
                >
                  {budget === item.id && <CheckCircle2 size={14} color="var(--accent)" />}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="option-group">
            <div className="option-label">3. Experience with AI dev tools?</div>
            <div className="chip-grid" role="group" aria-label="Experience level">
              {EXPERIENCE_OPTIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`choice-chip ${experience === item.id ? 'selected' : ''}`}
                  onClick={() => setExperience(item.id)}
                  title={item.desc}
                >
                  {experience === item.id && <CheckCircle2 size={14} color="var(--accent)" />}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="panel" aria-live="polite">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <div>
              <div className="option-label" style={{ marginBottom: 4 }}>
                Your Recommended Stack
              </div>
              <h2 className="section-title" style={{ fontSize: '1.25rem' }}>
                {activeGoal?.label}
              </h2>
            </div>
            <span className="badge badge-freemium">
              {budget === 'free' ? '$0 / mo' : budget === 'low' ? '~$10–25 / mo' : 'Pro Setup'}
            </span>
          </div>

          <div className="stack-card">
            <div className="stack-card-head">
              <span className="stack-role">
                <Wrench size={12} style={{ verticalAlign: -1, marginRight: 5 }} />
                Editor / AI Agent
              </span>
              <span className="badge badge-free">{recommendation.ide.badge}</span>
            </div>
            <h3 className="stack-name">{recommendation.ide.name}</h3>
            <p className="stack-why">{recommendation.ide.why}</p>
          </div>

          <div className="stack-card">
            <div className="stack-card-head">
              <span className="stack-role">
                <Cpu size={12} style={{ verticalAlign: -1, marginRight: 5 }} />
                Primary Model Pairing
              </span>
              <span className="badge badge-violet">{recommendation.model.badge}</span>
            </div>
            <h3 className="stack-name">{recommendation.model.name}</h3>
            <p className="stack-why">{recommendation.model.why}</p>
          </div>

          <div className="stack-card">
            <div className="stack-card-head">
              <span className="stack-role">
                <Layers size={12} style={{ verticalAlign: -1, marginRight: 5 }} />
                Essential Companion
              </span>
              <span className="badge badge-paid">{recommendation.helper.badge}</span>
            </div>
            <h3 className="stack-name">{recommendation.helper.name}</h3>
            <p className="stack-why">{recommendation.helper.why}</p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onOpenGuide(recommendation.setupTrackId)}
            >
              Open Setup Checklist
              <ArrowRight size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onBrowseTools(goal)}
            >
              Compare Tools for This Task
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
