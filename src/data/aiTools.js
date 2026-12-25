export const CATEGORIES = [
  'All',
  'Coding IDE / Agent',
  'Frontier Model',
  'UI & Frontend',
  'Game & 3D Assets',
  'Docs & Research',
  'Automation & API',
];

export const TASK_GOALS = [
  { id: 'website', label: 'Website / Landing Page', desc: 'Fast marketing site, portfolio, or React SPA' },
  { id: 'fullstack', label: 'Full-Stack Web App', desc: 'Auth, database, APIs, and production deploy' },
  { id: 'game', label: 'Game Development', desc: 'Godot, Unity, or Roblox / Luau experiences' },
  { id: 'mobile', label: 'Mobile App', desc: 'iOS & Android apps with Flutter or React Native' },
  { id: 'agent', label: 'AI App / Automation', desc: 'Chatbots, RAG, scripts, and tool-using agents' },
  { id: 'debug', label: 'Debugging & Refactoring', desc: 'Fix tricky bugs, legacy code, or slow builds' },
];

export const BUDGET_OPTIONS = [
  { id: 'free', label: 'Free Tier Only', desc: '$0/mo to learn & build MVPs' },
  { id: 'low', label: 'Budget ($10–25/mo)', desc: 'One solid subscription goes far' },
  { id: 'pro', label: 'Pro / Team', desc: 'Best quality & speed without limits' },
];

export const EXPERIENCE_OPTIONS = [
  { id: 'beginner', label: 'First Time', desc: 'Guide me step-by-step' },
  { id: 'intermediate', label: 'Know Basics', desc: 'Comfortable with Git & terminal' },
  { id: 'advanced', label: 'Experienced', desc: 'Want leverage & architecture speed' },
];

export const AI_TOOLS = [
  {
    id: 'antigravity',
    name: 'Google Antigravity / AI IDEs',
    maker: 'Agentic Workspace',
    category: 'Coding IDE / Agent',
    pricing: 'freemium',
    priceLabel: 'Free tier + Pro',
    contextWindow: 'Large multi-file',
    bestFor: ['Full-project editing', 'Terminal + tests', 'Multi-file refactors', 'MCP tools'],
    summary:
      'Runs an agent directly inside your workspace so it can read files, edit code across modules, run build/test commands, and verify results.',
    strengths: [
      'No manual copy-pasting between browser chat and editor',
      'Can run commands, read compiler errors, and fix them in a loop',
      'Supports skills, rules, and MCP integrations for docs & tools',
    ],
    watchOut:
      'Always use Git commits before large agent edits so you can inspect diffs and revert cleanly if an agent drifts.',
    url: 'https://antigravity.google',
    tasks: ['website', 'fullstack', 'game', 'mobile', 'agent', 'debug'],
  },
  {
    id: 'cursor',
    name: 'Cursor',
    maker: 'Anysphere',
    category: 'Coding IDE / Agent',
    pricing: 'freemium',
    priceLabel: 'Free hobby / $20 Pro',
    contextWindow: 'Repo-indexed',
    bestFor: ['Inline tab completion', 'Quick edits', 'VS Code familiarity'],
    summary:
      'A VS Code fork with strong tab-autocomplete and inline diff edits. Great if you already like VS Code extensions and want tight human-in-the-loop control.',
    strengths: [
      'Fast autocomplete predicts your next edit accurately',
      'Zero friction migrating VS Code themes & keybindings',
      'Lets you switch between multiple frontier models per task',
    ],
    watchOut:
      'Free tier fast requests run out quickly on heavy refactors—save stronger models for hard problems.',
    url: 'https://cursor.com',
    tasks: ['website', 'fullstack', 'debug', 'mobile'],
  },
  {
    id: 'claude-sonnet',
    name: 'Claude (Sonnet / Opus)',
    maker: 'Anthropic',
    category: 'Frontier Model',
    pricing: 'freemium',
    priceLabel: 'Free web / $20 Pro / API',
    contextWindow: '200K+ tokens',
    bestFor: ['Architecture', 'Clean refactors', 'UI code', 'Nuanced debugging'],
    summary:
      'Widely trusted for clean, idiomatic code, careful instruction-following, and spotting subtle edge cases in multi-file web and backend systems.',
    strengths: [
      'Produces readable, maintainable code with minimal fluff',
      'Strong at reviewing diffs and explaining why a bug happened',
      'Excellent for React, TypeScript, Python, and system design',
    ],
    watchOut:
      'Long chat threads degrade focus—start a fresh thread when switching features and pass only the relevant files.',
    url: 'https://claude.ai',
    tasks: ['website', 'fullstack', 'debug', 'agent'],
  },
  {
    id: 'gemini-pro',
    name: 'Gemini (Pro / Flash)',
    maker: 'Google',
    category: 'Frontier Model',
    pricing: 'freemium',
    priceLabel: 'Generous free tier / API',
    contextWindow: '1M+ tokens',
    bestFor: ['Huge codebases', 'Multimodal (UI/video)', 'Fast cheap loops', 'Research'],
    summary:
      'Best-in-class context window and multimodal input. Flash is great for high-speed edits and boilerplate; Pro handles deep reasoning, screenshots, and huge repos.',
    strengths: [
      'Can read entire folders, long PDFs, screenshots, and video recordings',
      'Flash tier gives fast, low-cost iteration for everyday tasks',
      'Free tier in AI Studio makes prototyping accessible at $0',
    ],
    watchOut:
      'On very broad prompts, ask it to output a concise plan first before generating hundreds of lines.',
    url: 'https://aistudio.google.com',
    tasks: ['website', 'fullstack', 'game', 'mobile', 'agent', 'debug'],
  },
  {
    id: 'openai-gpt',
    name: 'GPT / Codex Models',
    maker: 'OpenAI',
    category: 'Frontier Model',
    pricing: 'freemium',
    priceLabel: 'Free tier / $20 Plus / API',
    contextWindow: '128K–400K+ tokens',
    bestFor: ['Algorithmic bugs', 'Backend logic', 'Tool calling', 'General Q&A'],
    summary:
      'A reliable all-rounder for reasoning through tricky algorithms, writing structured backend services, and explaining unfamiliar frameworks clearly.',
    strengths: [
      'Strong reasoning variants for math, shaders, and complex state bugs',
      'Mature structured output & function-calling ecosystem',
      'Great for brainstorming specs and test cases before coding',
    ],
    watchOut:
      'Older model presets can suggest deprecated package APIs—always verify installed library versions.',
    url: 'https://chatgpt.com',
    tasks: ['fullstack', 'agent', 'debug', 'game'],
  },
  {
    id: 'deepseek-open',
    name: 'Open-Weight Models (DeepSeek / Qwen)',
    maker: 'Open Ecosystem',
    category: 'Frontier Model',
    pricing: 'free',
    priceLabel: 'Free locally / Low API cost',
    contextWindow: '64K–128K tokens',
    bestFor: ['Zero-cost APIs', 'Privacy / offline', 'Bulk code tasks'],
    summary:
      'Strong coding performance you can run locally via Ollama or call at a fraction of proprietary API costs for scripts, prototypes, and high-volume automation.',
    strengths: [
      'No vendor lock-in; ideal for learning APIs without surprise bills',
      'Can run offline on capable laptops or GPUs with Ollama',
      'Very cost-effective for batch processing and CI helpers',
    ],
    watchOut:
      'Small local models (7B–14B) struggle on multi-file architecture—use them for single-function edits or autocomplete.',
    url: 'https://ollama.com',
    tasks: ['agent', 'debug', 'website'],
  },
  {
    id: 'v0-ui',
    name: 'v0 / Lovable / Bolt',
    maker: 'UI App Builders',
    category: 'UI & Frontend',
    pricing: 'freemium',
    priceLabel: 'Free daily credits / Paid',
    contextWindow: 'App-scoped',
    bestFor: ['First drafts', 'Landing pages', 'Interactive mockups', 'Tailwind layouts'],
    summary:
      'Turn a plain-English description into a live previewed React/Tailwind UI in seconds. Ideal for breaking past a blank canvas before exporting to your own repo.',
    strengths: [
      'Instant visual preview with responsive layouts',
      'Great for exploring 2–3 visual directions quickly',
      'Exports standard React/HTML code you can refine locally',
    ],
    watchOut:
      'Avoid staying purely inside browser generators for complex backend logic—export to Git once the UI looks right.',
    url: 'https://v0.dev',
    tasks: ['website', 'fullstack'],
  },
  {
    id: 'meshy-3d',
    name: 'Meshy / Tripo / Blender AI',
    maker: '3D Asset Tools',
    category: 'Game & 3D Assets',
    pricing: 'freemium',
    priceLabel: 'Free credits / Paid tiers',
    contextWindow: 'Prompt + Image input',
    bestFor: ['3D props', 'Low-poly game assets', 'PBR textures', 'Prototypes'],
    summary:
      'Generates GLB, FBX, and OBJ 3D meshes and textures from text or concept images—massive time-saver for indie game developers prototyping worlds.',
    strengths: [
      'Exports directly to Godot, Unity, Roblox Studio, and Blender',
      'Image-to-3D gives much tighter consistency than text-only prompts',
      'Quickly populates background props so you can focus on gameplay',
    ],
    watchOut:
      'Always check polygon counts and UV maps before importing hero assets into mobile or Roblox games.',
    url: 'https://www.meshy.ai',
    tasks: ['game'],
  },
  {
    id: 'image-gen',
    name: 'Image Gen (Nano Banana / Midjourney / Flux)',
    maker: 'Visual AI',
    category: 'Game & 3D Assets',
    pricing: 'freemium',
    priceLabel: 'Free tiers / Paid',
    contextWindow: 'Prompt + Reference image',
    bestFor: ['Icons & logos', 'Game sprites', 'Mood boards', 'Hero art'],
    summary:
      'Creates concept art, UI illustrations, skyboxes, and textures to keep your website or game visually cohesive without waiting on placeholder boxes.',
    strengths: [
      'Reference images help keep consistent style across a whole pack',
      'Saves hours on concept sketches and color palette exploration',
      'Works great alongside CSS/SVG for crisp app UI',
    ],
    watchOut:
      'Avoid baking UI text directly into generated images—always render buttons, headings, and labels in real HTML/CSS.',
    url: 'https://aistudio.google.com',
    tasks: ['website', 'game', 'mobile'],
  },
  {
    id: 'context7',
    name: 'Context7 / Live Docs Search',
    maker: 'Docs MCP',
    category: 'Docs & Research',
    pricing: 'free',
    priceLabel: 'Free / Open MCP',
    contextWindow: 'Version-matched docs',
    bestFor: ['Up-to-date APIs', 'Zero hallucinated methods', 'Framework setup'],
    summary:
      'Pulls live, version-specific documentation directly into your AI assistant so it stops inventing old React, Next.js, Tailwind, or Flutter syntax.',
    strengths: [
      'Fixes the #1 cause of broken AI-generated setup code',
      'Lightweight MCP server works across modern AI editors',
      'Keeps answers accurate right after major library upgrades',
    ],
    watchOut:
      'Specify the exact package name and major version when querying docs (e.g., React 19, Tailwind v4).',
    url: 'https://context7.com',
    tasks: ['website', 'fullstack', 'mobile', 'agent', 'debug'],
  },
  {
    id: 'n8n-ai',
    name: 'n8n / GitHub Actions + AI',
    maker: 'Workflow Automation',
    category: 'Automation & API',
    pricing: 'freemium',
    priceLabel: 'Self-host free / Cloud paid',
    contextWindow: 'Node-based pipelines',
    bestFor: ['Webhooks', 'Auto-emails', 'PR reviews', 'Scheduled tasks'],
    summary:
      'Connects webhooks, databases, Slack/Discord, and AI APIs visually or in CI so your app can automate repetitive work reliably.',
    strengths: [
      'Self-hostable open-source option keeps costs near zero',
      'Clear execution logs make debugging API failures easy',
      'Great bridge between prototypes and real daily automations',
    ],
    watchOut:
      'Never hardcode API keys inside workflow JSON exports—always store them in environment secrets.',
    url: 'https://n8n.io',
    tasks: ['agent', 'fullstack'],
  },
  {
    id: 'github-copilot',
    name: 'GitHub Copilot',
    maker: 'GitHub',
    category: 'Coding IDE / Agent',
    pricing: 'freemium',
    priceLabel: 'Free tier / $10 Pro / Free for Students',
    contextWindow: 'Editor + PR context',
    bestFor: ['Students', 'Fast autocomplete', 'PR summaries', 'VS Code'],
    summary:
      'Tightly integrated with GitHub repositories, VS Code, and JetBrains. A top pick if you want a low-cost starter assistant or free student access.',
    strengths: [
      'Generous free tier and free Pro for verified students',
      'Great inline suggestions while you type boilerplate',
      'Directly assists inside pull requests and commit messages',
    ],
    watchOut:
      'Don’t rely on autocomplete alone to design database schemas—plan your structure first in a quick prompt.',
    url: 'https://github.com/features/copilot',
    tasks: ['website', 'fullstack', 'mobile', 'debug'],
  },
];

export function getRecommendedStack(goal, budget, experience) {
  const ideMap = {
    free: {
      name: experience === 'beginner' ? 'VS Code + Gemini / Copilot Free' : 'Antigravity / AI IDE (Free Tier)',
      badge: 'Free Tier',
      why:
        experience === 'beginner'
          ? 'Start with zero cost and clean inline guidance. Easy to install on Windows, Mac, or Linux.'
          : 'Edit multiple files, run terminal checks, and pair with live docs without paying upfront.',
    },
    low: {
      name: 'Cursor Pro or GitHub Copilot Pro',
      badge: '$10–20 / mo',
      why: 'Gives you fast autocomplete plus strong agent edits across your whole repo on a predictable monthly budget.',
    },
    pro: {
      name: 'Agentic AI IDE + Multi-Model Routing',
      badge: 'Pro Stack',
      why: 'Use fast models for quick edits and frontier reasoning models for architecture, security, and tricky bugs.',
    },
  };

  const modelByGoal = {
    website: {
      name: budget === 'free' ? 'Gemini Flash + v0 Free' : 'Claude Sonnet + Gemini Flash',
      badge: budget === 'free' ? 'Free' : 'Best Balance',
      why: 'Use a fast visual builder or Flash for layout drafts, then refine accessibility, CSS, and logic with a clean coding model.',
    },
    fullstack: {
      name: budget === 'free' ? 'Gemini Pro (AI Studio) + DeepSeek' : 'Claude Sonnet + GPT Reasoning',
      badge: budget === 'free' ? 'Free API' : 'High Accuracy',
      why: 'Strong instruction-following prevents broken auth flows, mismatched database schemas, and silent API errors.',
    },
    game: {
      name: budget === 'free' ? 'Gemini Pro + Godot Docs / Roblox AI' : 'Claude Sonnet + Gemini Multimodal',
      badge: 'Game Ready',
      why: 'Pair a careful coding model for state machines/physics with multimodal input so you can share screenshots of glitches.',
    },
    mobile: {
      name: budget === 'free' ? 'Gemini Flash + Flutter DevTools' : 'Claude Sonnet + Context7 Docs',
      badge: 'Mobile Stack',
      why: 'Mobile SDKs update frequently—pairing your model with live docs stops outdated widget and Gradle errors.',
    },
    agent: {
      name: budget === 'free' ? 'Gemini API Free + Ollama Local' : 'GPT / Claude Tool Calling + Fast Router',
      badge: 'API Ready',
      why: 'Use cheap/fast models for routing and extraction; reserve heavier models only for final synthesis or hard reasoning.',
    },
    debug: {
      name: budget === 'free' ? 'Gemini Pro (1M Context)' : 'Claude Opus / Reasoning Model',
      badge: 'Deep Debug',
      why: 'Feed the exact stack trace, failing test, and the two files involved—don’t dump your whole repo blindly.',
    },
  };

  const helperByGoal = {
    website: {
      name: 'Context7 MCP + Vite DevTools',
      badge: 'Prevents Errors',
      why: 'Keeps Tailwind, React, and router syntax accurate to the version you actually installed.',
    },
    fullstack: {
      name: 'Git + .env.example + Automated Tests',
      badge: 'Safety Net',
      why: 'Checkpoint every working milestone in Git and never commit real API keys to your repository.',
    },
    game: {
      name: 'Meshy / Blender AI + Image Gen',
      badge: '3D & Art',
      why: 'Generate placeholder 3D props, textures, and icons quickly so you can test fun gameplay on day one.',
    },
    mobile: {
      name: 'Emulator / Live Preview + Widget Tests',
      badge: 'Visual QA',
      why: 'Catch layout overflows, dark mode contrast issues, and small-screen clipping early.',
    },
    agent: {
      name: 'n8n / Prompt Eval Sheet',
      badge: 'Reliability',
      why: 'Test your prompts against 5 tricky edge cases before connecting them to real users or webhooks.',
    },
    debug: {
      name: 'Minimal Repro Script + Git Diff',
      badge: 'Root Cause',
      why: 'Force the AI to explain the root cause before applying a fix—never accept blind try/catch wrappers.',
    },
  };

  return {
    ide: ideMap[budget],
    model: modelByGoal[goal],
    helper: helperByGoal[goal],
    setupTrackId: goal === 'debug' ? 'website' : goal,
  };
}
