export const STARTER_TEMPLATES = {
  website: {
    filename: 'AGENTS.md',
    label: 'Download AGENTS.md',
    description: 'Drop this in your project root so any AI coding assistant follows your stack and keeps edits clean.',
    content: `# Project Guidelines

## Stack
- React + Vite (JavaScript/TypeScript)
- Responsive CSS (mobile-first, accessible focus states)

## Rules for AI Assistants
- Inspect existing files and \`package.json\` before adding any new dependency.
- Make small, focused edits; do not rewrite unrelated components.
- Always run \`npm run build\` to verify changes compile cleanly.
- Keep secrets out of frontend code (never hardcode API keys).
`,
  },
  fullstack: {
    filename: '.env.example',
    label: 'Download .env.example',
    description: 'Commit this safe placeholder file to Git; keep real keys only inside .env.local.',
    content: `# Copy to .env.local and fill in real values (NEVER commit .env.local)

# Public client values (safe for browser)
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# Private server-only secrets (NEVER prefix with NEXT_PUBLIC_ or VITE_)
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
OPENAI_API_KEY=your-api-key
`,
  },
  game: {
    filename: 'GAME_RULES.md',
    label: 'Download GAME_RULES.md',
    description: 'Prevents AI from mixing server/client security or breaking your core game loop.',
    content: `# Game Project AI Rules

## Core Principle
- Test one playable loop first (move -> interact -> score -> restart) before adding polish.

## Architecture
- Keep speeds, health, wave timings, and prices in a single Config module.
- For multiplayer (Roblox/Luau): validate currency, damage, and inventory strictly on the Server.
- Optimize AI-generated 3D meshes (polycount & UVs) before importing into mobile scenes.

## Debugging
- Always paste the exact Output/Console error and line number before asking for a fix.
`,
  },
  mobile: {
    filename: 'FLUTTER_RULES.md',
    label: 'Download FLUTTER_RULES.md',
    description: 'Stops common Flutter overflows, deprecated widgets, and unanalyzed edits.',
    content: `# Flutter Project AI Rules

## UI Safety
- Wrap forms and long screens in \`SafeArea\` + \`SingleChildScrollView\` to prevent \`RenderFlex overflowed\`.
- Test both light/dark contrast and small phone screen widths.

## Quality Gate
- Run \`flutter analyze\` and \`flutter test\` after every feature.
- Do not upgrade major dependencies without explaining breaking changes first.
`,
  },
  agent: {
    filename: '.env.example',
    label: 'Download .env.example',
    description: 'Safe secret template for AI scripts and API workflows with zero accidental leaks.',
    content: `# Copy to .env and keep .env in .gitignore
GEMINI_API_KEY=your-gemini-key
OPENAI_API_KEY=your-openai-key

# Safety defaults
REQUEST_TIMEOUT_SECONDS=30
MAX_RETRIES=3
`,
  },
  unity: {
    filename: 'UNITY_RULES.md',
    label: 'Download UNITY_RULES.md',
    description: 'Clean C# rules so AI scripts stay modular and Inspector-friendly.',
    content: `# Unity C# AI Rules

- Prefer small, single-purpose MonoBehaviours with \`[SerializeField]\` private fields.
- Never use \`GameObject.Find\` inside \`Update()\`; cache component references in \`Awake()\`.
- Keep ScriptableObjects for tunable game data (weapons, enemies, levels).
- Verify Console has zero red errors before committing.
`,
  },
  extension: {
    filename: 'manifest.json',
    label: 'Download manifest.json',
    description: 'Minimal Manifest V3 starter for Chrome/Edge extensions.',
    content: `{
  "manifest_version": 3,
  "name": "My AI Utility Extension",
  "version": "0.1.0",
  "description": "A clean Manifest V3 browser extension starter.",
  "action": {
    "default_popup": "popup.html"
  },
  "permissions": ["storage"]
}
`,
  },
};
