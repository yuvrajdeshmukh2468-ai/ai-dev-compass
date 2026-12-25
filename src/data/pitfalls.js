export const PITFALLS = [
  {
    id: 'vague-prompts',
    category: 'Prompting',
    title: 'Asking "Build me an entire app" in one prompt',
    impact: 'High',
    symptom: 'You get 400 lines of broken boilerplate, missing imports, and generic styling that collapses on the first edit.',
    fix: 'Break every project into tiny vertical slices: scaffold → static UI → real data → interactions → polish. One feature per prompt.',
    badPrompt: '"Build a complete SaaS dashboard with auth, payments, analytics, and dark mode."',
    goodPrompt:
      '"Step 1: Using React + Vite in this repo, build only the responsive sidebar layout and 3 placeholder stat cards. Do not add auth or database yet."',
  },
  {
    id: 'wrong-model',
    category: 'Model Choice',
    title: 'Using the heaviest model for everything (or weakest for architecture)',
    impact: 'Medium',
    symptom: 'You burn through rate limits fixing typos, or get messy spaghetti code trying to design a database with a tiny model.',
    fix: 'Match the model to the job: use fast/cheap models for CSS tweaks, docs, and small edits; use frontier reasoning models for planning, security, and hard bugs.',
    badPrompt: 'Running a slow deep-reasoning model just to rename a button color.',
    goodPrompt: 'Plan once with a strong reasoning model → implement 5 small tasks with a fast coding model → review the final diff.',
  },
  {
    id: 'context-rot',
    category: 'Workflow',
    title: 'Staying in the same 100-message chat thread',
    impact: 'High',
    symptom: 'The AI forgets earlier rules, starts re-introducing old bugs, and repeats files you already deleted.',
    fix: 'Start a fresh chat for each distinct feature. Paste a 3-line summary of the current state + only the 2–3 files that matter.',
    badPrompt: '"Remember that file we changed 40 messages ago? Fix the bug in it."',
    goodPrompt:
      '"New task: Fix duplicate checkout submissions in `src/pages/Checkout.jsx`. Expected: disable button while submitting. Here is the exact error log:"',
  },
  {
    id: 'no-git',
    category: 'Safety',
    title: 'Skipping Git checkpoints before AI edits',
    impact: 'Critical',
    symptom: 'The AI breaks a working feature while trying to fix a tiny bug, and you can’t remember what changed.',
    fix: 'Run `git commit` every time something works. If an AI experiment goes sideways, `git diff` shows what changed and `git restore` resets it instantly.',
    badPrompt: 'Letting an agent rewrite 12 files on top of uncommitted work.',
    goodPrompt: 'Commit working state → ask for one focused edit → test → commit again.',
  },
  {
    id: 'leaked-keys',
    category: 'Security',
    title: 'Hardcoding API keys or putting secrets in frontend code',
    impact: 'Critical',
    symptom: 'Surprise billing spikes or revoked keys seconds after pushing to a public GitHub repo.',
    fix: 'Store secrets in `.env.local` (listed in `.gitignore`), commit an empty `.env.example`, and call paid AI APIs from a backend route—never from browser JS.',
    badPrompt: '`const apiKey = "sk-live-1234..."` inside `App.jsx`.',
    goodPrompt: '`fetch("/api/chat")` on frontend; read `process.env.OPENAI_API_KEY` only inside the server route.',
  },
  {
    id: 'hallucinated-pkgs',
    category: 'Setup',
    title: 'Blindly installing outdated or hallucinated packages',
    impact: 'Medium',
    symptom: 'npm/pip errors, incompatible versions, or imported functions that don’t exist in the library you installed.',
    fix: 'Ask the AI to check `package.json` or search live official docs (like Context7) before importing any third-party package.',
    badPrompt: '"Add authentication and charts using whatever packages work."',
    goodPrompt: '"Use only the packages already listed in `package.json`. If you need a new package, tell me its exact name and why first."',
  },
];

export const GOLDEN_PROMPT_TEMPLATE = `Context: [Framework + version, e.g. React 19 + Vite, or Godot 4.3]
Goal: [One concrete outcome you want working]
Files involved: [Exact paths, e.g. src/App.jsx, src/data/items.js]
Constraints: [Keep existing design / don't add new dependencies / mobile responsive]
Done when: [Exact behavior or build command to verify]`;
