import React, { useState } from 'react';
import Header from './components/Header';
import StackMatcher from './components/StackMatcher';
import ToolDirectory from './components/ToolDirectory';
import SetupGuides from './components/SetupGuides';
import PitfallsHub from './components/PitfallsHub';
import LessonsHub from './components/LessonsHub';

export default function App() {
  const [activeTab, setActiveTab] = useState('matcher');
  const [selectedTrackId, setSelectedTrackId] = useState('website');
  const [directoryTask, setDirectoryTask] = useState('all');

  function handleOpenGuide(trackId) {
    setSelectedTrackId(trackId);
    setActiveTab('guides');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleBrowseTools(taskId) {
    setDirectoryTask(taskId || 'all');
    setActiveTab('directory');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div id="top">
      <Header activeTab={activeTab} onSelectTab={setActiveTab} />

      <main className="container">
        {activeTab === 'matcher' && (
          <StackMatcher onOpenGuide={handleOpenGuide} onBrowseTools={handleBrowseTools} />
        )}

        {activeTab === 'directory' && (
          <ToolDirectory key={directoryTask} initialTask={directoryTask} />
        )}

        {activeTab === 'guides' && (
          <SetupGuides
            activeTrackId={selectedTrackId}
            onSelectTrack={setSelectedTrackId}
          />
        )}

        {activeTab === 'pitfalls' && <PitfallsHub />}

        {activeTab === 'lessons' && <LessonsHub />}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            <strong>AI Dev Compass</strong> — Built to help developers pick the right AI tool and
            get set up without guesswork.
          </span>
          <span style={{ display: 'inline-flex', flexWrap: 'wrap', gap: 14, alignItems: 'center' }}>
            <a
              href="https://github.com/yuvrajdeshmukh2468-ai/ai-dev-compass/issues/new?template=suggest-tool.md"
              target="_blank"
              rel="noreferrer"
              style={{ color: 'var(--accent)', fontWeight: 600 }}
            >
              Suggest a Tool / Fix ↗
            </a>
            <a
              href="https://github.com/yuvrajdeshmukh2468-ai/ai-dev-compass"
              target="_blank"
              rel="noreferrer"
              style={{ color: 'var(--text-secondary)' }}
            >
              GitHub Repo
            </a>
            <span>Progress saved locally in browser.</span>
          </span>
        </div>
      </footer>
    </div>
  );
}
