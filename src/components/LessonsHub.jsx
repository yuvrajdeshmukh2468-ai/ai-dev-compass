import React, { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Check, RotateCcw, ShieldCheck } from 'lucide-react';
import { LESSON_CATEGORIES, PRE_LAUNCH_CHECKS, REAL_LESSONS } from '../data/realLessons';

const STORAGE_KEY = 'ai-dev-compass-prelaunch-v1';

function loadChecklistState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function severityBadgeClass(severity) {
  if (severity === 'Critical') return 'badge badge-warn';
  if (severity === 'High') return 'badge badge-paid';
  return 'badge badge-freemium';
}

export default function LessonsHub() {
  const [checkedMap, setCheckedMap] = useState(loadChecklistState);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedMap));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [checkedMap]);

  const totalChecks = PRE_LAUNCH_CHECKS.length;
  const completedChecks = useMemo(
    () => PRE_LAUNCH_CHECKS.filter((item) => Boolean(checkedMap[item.id])).length,
    [checkedMap]
  );
  const progressPct = totalChecks > 0 ? Math.round((completedChecks / totalChecks) * 100) : 0;
  const allPassed = totalChecks > 0 && completedChecks === totalChecks;

  const filteredLessons = useMemo(() => {
    if (activeCategory === 'All') return REAL_LESSONS;
    return REAL_LESSONS.filter((lesson) => lesson.category === activeCategory);
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts = { All: REAL_LESSONS.length };
    REAL_LESSONS.forEach((lesson) => {
      counts[lesson.category] = (counts[lesson.category] || 0) + 1;
    });
    return counts;
  }, []);

  function toggleCheck(id) {
    setCheckedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function resetChecklist() {
    setCheckedMap({});
  }

  return (
    <section className="section" aria-labelledby="lessons-heading">
      <div className="section-header">
        <div>
          <h2 id="lessons-heading" className="section-title">
            Field-Tested Lessons &amp; Pre-Launch Gate
          </h2>
          <p className="section-desc">
            Hard-won post-mortems from real AI-assisted web, app, and game launches—paired with an
            interactive pre-launch gate to catch release-breaking mistakes before users do.
          </p>
        </div>
        <span className="badge badge-tag">
          {filteredLessons.length} of {REAL_LESSONS.length} lessons
        </span>
      </div>

      {/* Interactive Pre-Launch Gate Checklist */}
      <div className="panel" style={{ marginBottom: 24 }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 12,
            paddingBottom: 14,
            borderBottom: '1px solid var(--border)',
          }}
        >
          <div>
            <div
              className="option-label"
              style={{ marginBottom: 4, color: allPassed ? 'var(--emerald)' : 'var(--accent)' }}
            >
              <ShieldCheck size={14} aria-hidden="true" />
              Pre-Launch Gate Checklist
            </div>
            <h3 style={{ margin: 0, fontSize: '1.12rem' }}>
              Verify every release gate before you deploy, tag, or announce
            </h3>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className={`badge ${allPassed ? 'badge-free' : 'badge-freemium'}`}>
              {completedChecks}/{totalChecks} passed ({progressPct}%)
            </span>
            <button
              type="button"
              className="btn btn-sm btn-ghost"
              onClick={resetChecklist}
              disabled={completedChecks === 0}
              title="Reset pre-launch gate checklist"
            >
              <RotateCcw size={13} aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>

        <div
          className="progress-bar"
          role="progressbar"
          aria-label="Pre-launch checklist progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressPct}
          style={{ marginTop: 14 }}
        >
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>

        <div>
          {PRE_LAUNCH_CHECKS.map((item, index) => {
            const isChecked = Boolean(checkedMap[item.id]);
            return (
              <div key={item.id} className={`step-card ${isChecked ? 'done' : ''}`}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isChecked}
                  aria-label={`Mark "${item.label}" as ${isChecked ? 'incomplete' : 'complete'}`}
                  className={`step-check ${isChecked ? 'checked' : ''}`}
                  onClick={() => toggleCheck(item.id)}
                >
                  {isChecked && <Check size={14} strokeWidth={3} aria-hidden="true" />}
                </button>

                <div className="step-body">
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                    }}
                  >
                    <h4 className="step-title">
                      {index + 1}. {item.label}
                    </h4>
                    <span className="badge badge-tag">{item.category}</span>
                  </div>
                  <p className="step-desc">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Category Filter Chips */}
      <div
        className="chip-grid"
        role="group"
        aria-label="Filter lessons by category"
        style={{ marginBottom: 20 }}
      >
        {LESSON_CATEGORIES.map((category) => {
          const isSelected = activeCategory === category;
          const count = categoryCounts[category] ?? 0;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isSelected}
              className={`choice-chip ${isSelected ? 'selected' : ''}`}
              onClick={() => setActiveCategory(category)}
              style={{ padding: '7px 12px', fontSize: '0.82rem' }}
            >
              <span>{category}</span>
              <span className="badge badge-tag" style={{ padding: '1px 7px', fontSize: '0.68rem' }}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* 2-Column Grid of Field-Tested Lesson Cards */}
      <div className="grid-2">
        {filteredLessons.map((lesson) => (
          <article key={lesson.id} className="tool-card">
            <div className="tool-head">
              <div>
                <div className="tool-maker" style={{ marginTop: 0, marginBottom: 4 }}>
                  {lesson.category}
                </div>
                <h3 className="tool-name">{lesson.title}</h3>
              </div>
              <span className={severityBadgeClass(lesson.severity)}>
                {lesson.severity === 'Critical' && (
                  <AlertTriangle size={12} aria-hidden="true" />
                )}
                {lesson.severity}
              </span>
            </div>

            <p className="tool-summary">
              <strong style={{ color: 'var(--text)' }}>What happened:</strong>{' '}
              {lesson.whatHappened}
            </p>

            <p className="tool-summary">
              <strong style={{ color: 'var(--amber)' }}>Root cause:</strong> {lesson.rootCause}
            </p>

            <p className="tool-summary">
              <strong style={{ color: 'var(--emerald)' }}>Fix:</strong> {lesson.fix}
            </p>

            <div className="watchout-box">
              <strong>Prevention check:</strong> {lesson.preventionCheck}
            </div>

            <div className="tag-row" style={{ marginTop: 'auto' }}>
              {lesson.tags.map((tag) => (
                <span key={tag} className="badge badge-tag">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
