export const SETUP_TRACKS = [
  {
    id: 'website',
    title: 'Modern Website (React + Vite)',
    subtitle: 'Fastest way to ship a portfolio, SaaS landing page, or interactive tool.',
    timeEstimate: '10–15 min',
    level: 'Beginner Friendly',
    steps: [
      {
        id: 'web-1',
        title: 'Install Node.js LTS & Git',
        description:
          'You need Node.js to run modern web dev servers and Git to save safe checkpoints before AI edits.',
        commands: {
          windows: 'winget install OpenJS.NodeJS.LTS Git.Git',
          mac: 'brew install node git',
          linux: 'sudo apt update && sudo apt install -y nodejs npm git',
        },
        pitfall: 'Restart your terminal after installing so `node -v` and `git --version` are recognized on PATH.',
      },
      {
        id: 'web-2',
        title: 'Create your project with Vite + React',
        description:
          'Avoid slow legacy bundlers. Vite starts in under a second and gives instant live preview while editing.',
        commands: {
          windows: 'npm create vite@latest my-site -- --template react\ncd my-site\nnpm install\nnpm run dev',
          mac: 'npm create vite@latest my-site -- --template react\ncd my-site\nnpm install\nnpm run dev',
          linux: 'npm create vite@latest my-site -- --template react\ncd my-site\nnpm install\nnpm run dev',
        },
        pitfall: 'Open the exact localhost URL printed in the terminal (usually http://localhost:5173).',
      },
      {
        id: 'web-3',
        title: 'Initialize Git & add a project rule file',
        description:
          'Create a first commit so you can always undo a bad AI edit. Add a short `AGENTS.md` or `README.md` describing your tech stack.',
        commands: {
          windows: 'git init\ngit add .\ngit commit -m "chore: initial vite react setup"',
          mac: 'git init\ngit add .\ngit commit -m "chore: initial vite react setup"',
          linux: 'git init\ngit add .\ngit commit -m "chore: initial vite react setup"',
        },
        pitfall: 'Never ask an AI to rewrite 10 files at once before committing your working baseline.',
      },
      {
        id: 'web-4',
        title: 'Verify production build before deploying',
        description:
          'Dev mode hides broken imports and case-sensitive filename issues. Always test the production build locally.',
        commands: {
          windows: 'npm run build\nnpm run preview',
          mac: 'npm run build\nnpm run preview',
          linux: 'npm run build\nnpm run preview',
        },
        pitfall: 'Windows ignores file-name casing (`Card.jsx` vs `card.jsx`), while Linux servers fail the build. Match exact casing.',
      },
      {
        id: 'web-5',
        title: 'Deploy free on Vercel, Netlify, or Cloudflare Pages',
        description:
          'Push your repo to GitHub and connect it to a static host so every push automatically updates your live HTTPS site.',
        commands: {
          windows: 'npx vercel --prod',
          mac: 'npx vercel --prod',
          linux: 'npx vercel --prod',
        },
        pitfall: 'Set build command to `npm run build` and output directory to `dist` if prompted.',
      },
    ],
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Web App',
    subtitle: 'Frontend + backend API + database + authentication without security leaks.',
    timeEstimate: '20–30 min',
    level: 'Intermediate',
    steps: [
      {
        id: 'fs-1',
        title: 'Scaffold a typed full-stack project (Next.js)',
        description:
          'TypeScript catches AI hallucinations (wrong prop names, missing fields) immediately at compile time.',
        commands: {
          windows: 'npx create-next-app@latest my-app --typescript --tailwind --eslint --app',
          mac: 'npx create-next-app@latest my-app --typescript --tailwind --eslint --app',
          linux: 'npx create-next-app@latest my-app --typescript --tailwind --eslint --app',
        },
        pitfall: 'Always specify the framework version in your AI prompts (e.g., Next.js App Router, not Pages Router).',
      },
      {
        id: 'fs-2',
        title: 'Lock down environment variables early',
        description:
          'Create `.env.local` for real secrets and commit `.env.example` with empty placeholder keys.',
        commands: {
          windows: 'New-Item .env.local -ItemType File\nNew-Item .env.example -ItemType File\nAdd-Content .gitignore "`n.env.local"',
          mac: 'touch .env.local .env.example\necho ".env.local" >> .gitignore',
          linux: 'touch .env.local .env.example\necho ".env.local" >> .gitignore',
        },
        pitfall: 'Never prefix secret keys with `NEXT_PUBLIC_` or `VITE_`—those get sent straight to the user’s browser.',
      },
      {
        id: 'fs-3',
        title: 'Connect a managed database (Supabase / Postgres)',
        description:
          'Define your tables and Row-Level Security (RLS) policies before building UI forms.',
        commands: {
          windows: 'npm install @supabase/supabase-js zod',
          mac: 'npm install @supabase/supabase-js zod',
          linux: 'npm install @supabase/supabase-js zod',
        },
        pitfall: 'Validate every incoming API payload on the server using Zod—never trust client-side checks alone.',
      },
      {
        id: 'fs-4',
        title: 'Run typecheck + build as your AI gate',
        description:
          'After every AI-generated feature, run typecheck and build to catch silent mismatches immediately.',
        commands: {
          windows: 'npx tsc --noEmit\nnpm run build',
          mac: 'npx tsc --noEmit\nnpm run build',
          linux: 'npx tsc --noEmit\nnpm run build',
        },
        pitfall: 'Never let an AI disable ESLint or add `// @ts-ignore` just to make a build turn green.',
      },
    ],
  },
  {
    id: 'game',
    title: 'Game Development (Godot / Roblox)',
    subtitle: 'Set up clean code syncing, assets, and playtest loops for 2D or 3D games.',
    timeEstimate: '15–25 min',
    level: 'Beginner Friendly',
    steps: [
      {
        id: 'game-1',
        title: 'Pick ONE engine and install it cleanly',
        description:
          'Godot 4 is lightweight & open-source for 2D/3D indie games. Roblox Studio is great for instant multiplayer. Unity fits larger cross-platform teams.',
        commands: {
          windows: 'winget install GodotEngine.GodotEngine\n# Or for Roblox Studio: download from create.roblox.com',
          mac: 'brew install --cask godot',
          linux: 'flatpak install flathub org.godotengine.Godot',
        },
        pitfall: 'Don’t switch engines mid-week—finish one tiny playable loop (move → score → restart) first.',
      },
      {
        id: 'game-2',
        title: 'Separate game config from core logic',
        description:
          'Put speeds, health, prices, and wave timings in one Config file so AI can tune balance without breaking physics.',
        commands: {
          windows: 'mkdir src, src/config, src/systems, assets/models, assets/audio',
          mac: 'mkdir -p src/config src/systems assets/models assets/audio',
          linux: 'mkdir -p src/config src/systems assets/models assets/audio',
        },
        pitfall: 'In Roblox/Luau, keep authoritative money, health, and damage on the Server—never trust Client remotes.',
      },
      {
        id: 'game-3',
        title: 'Use placeholder blocks before AI 3D assets',
        description:
          'Test movement, camera feel, and collision with plain grey cubes first. Import AI-generated GLB/FBX meshes once the loop feels fun.',
        commands: {
          windows: '# For Roblox external editor syncing, install Rojo via Aftman/Rokit:\n# rokit init && rokit add rojo-rbx/rojo',
          mac: '# For Roblox external editor syncing, install Rojo via Rokit:\n# rokit init && rokit add rojo-rbx/rojo',
          linux: '# Install Blender for optimizing AI meshes:\nsudo apt install -y blender',
        },
        pitfall: 'AI-generated 3D meshes often have too many triangles. Decimate them in Blender before importing to mobile games.',
      },
      {
        id: 'game-4',
        title: 'Playtest after every single mechanic',
        description:
          'Ask the AI to add one small feature, run the game, check the console/output window, and commit before moving on.',
        commands: {
          windows: 'git add .\ngit commit -m "feat: playable core loop checkpoint"',
          mac: 'git add .\ngit commit -m "feat: playable core loop checkpoint"',
          linux: 'git add .\ngit commit -m "feat: playable core loop checkpoint"',
        },
        pitfall: 'Always copy the exact line number and error message from the Studio/Engine Output panel into your AI prompt.',
      },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile App (Flutter)',
    subtitle: 'Build iOS and Android apps from one codebase with live hot reload.',
    timeEstimate: '20–30 min',
    level: 'Beginner Friendly',
    steps: [
      {
        id: 'mob-1',
        title: 'Install Flutter SDK & verify your environment',
        description:
          'Run `flutter doctor` right away—it tells you exactly which missing component (Android Studio, SDK, licenses) to fix.',
        commands: {
          windows: 'winget install Google.Flutter\nflutter doctor',
          mac: 'brew install --cask flutter\nflutter doctor',
          linux: 'sudo snap install flutter --classic\nflutter doctor',
        },
        pitfall: 'Accept Android licenses (`flutter doctor --android-licenses`) before wondering why your emulator build fails.',
      },
      {
        id: 'mob-2',
        title: 'Create your app & enable hot reload',
        description:
          'Start with a clean project and test on Chrome/desktop first if your laptop is low on RAM for a full Android emulator.',
        commands: {
          windows: 'flutter create my_app\ncd my_app\nflutter run',
          mac: 'flutter create my_app\ncd my_app\nflutter run',
          linux: 'flutter create my_app\ncd my_app\nflutter run',
        },
        pitfall: 'Ask the AI to check for `RenderFlex overflowed` by wrapping scrollable forms in `SingleChildScrollView` and `SafeArea`.',
      },
      {
        id: 'mob-3',
        title: 'Run static analysis & widget tests',
        description:
          'Catch deprecated Flutter widgets and unused imports generated by older AI training data.',
        commands: {
          windows: 'flutter analyze\nflutter test',
          mac: 'flutter analyze\nflutter test',
          linux: 'flutter analyze\nflutter test',
        },
        pitfall: 'Never upgrade major packages blindly—let `dart fix --apply` clean up mechanical lint issues safely.',
      },
    ],
  },
  {
    id: 'agent',
    title: 'AI App / Automation & APIs',
    subtitle: 'Build safe chatbots, scripts, and tool-calling workflows without surprise bills.',
    timeEstimate: '15–20 min',
    level: 'Intermediate',
    steps: [
      {
        id: 'ag-1',
        title: 'Set up an isolated environment (Node or Python)',
        description:
          'Always use a virtual environment (Python) or dedicated folder (Node) so packages don’t clash globally.',
        commands: {
          windows: 'python -m venv .venv\n.venv\\Scripts\\Activate.ps1\npip install python-dotenv google-genai',
          mac: 'python3 -m venv .venv\nsource .venv/bin/activate\npip install python-dotenv google-genai',
          linux: 'python3 -m venv .venv\nsource .venv/bin/activate\npip install python-dotenv google-genai',
        },
        pitfall: 'Read official SDK docs—many AI models still suggest deprecated v0/v1 OpenAI or Gemini library imports.',
      },
      {
        id: 'ag-2',
        title: 'Store API keys safely & set billing caps',
        description:
          'Set a monthly hard spend limit inside your AI provider dashboard before running any loop or agent script.',
        commands: {
          windows: 'Set-Content .env "GEMINI_API_KEY=your_key_here"\nAdd-Content .gitignore "`n.env"',
          mac: 'echo "GEMINI_API_KEY=your_key_here" > .env\necho ".env" >> .gitignore',
          linux: 'echo "GEMINI_API_KEY=your_key_here" > .env\necho ".env" >> .gitignore',
        },
        pitfall: 'Never commit `.env` to GitHub—automated bots scan public repos for leaked keys in seconds.',
      },
      {
        id: 'ag-3',
        title: 'Start with a single structured test call',
        description:
          'Prove your prompt, JSON schema, and error handling work on 3 sample inputs before wrapping it in a UI.',
        commands: {
          windows: 'python test_prompt.py',
          mac: 'python3 test_prompt.py',
          linux: 'python3 test_prompt.py',
        },
        pitfall: 'Always add retries with backoff and a clear timeout so one slow API call never hangs your whole app.',
      },
    ],
  },
  {
    id: 'unity',
    title: 'Unity Game (C#)',
    subtitle: 'Set up Unity Hub, VS Code / AI IDE C# support, and clean Git rules for large assets.',
    timeEstimate: '25–35 min',
    level: 'Intermediate',
    steps: [
      {
        id: 'uni-1',
        title: 'Install Unity Hub & LTS Editor',
        description:
          'Always pick the latest LTS (Long-Term Support) version so tutorials, packages, and AI answers stay compatible.',
        commands: {
          windows: 'winget install Unity.UnityHub',
          mac: 'brew install --cask unity-hub',
          linux: '# Download Unity Hub AppImage from unity.com/download',
        },
        pitfall: 'Skip beta editor releases on your first project—asset store packages often break on pre-release builds.',
      },
      {
        id: 'uni-2',
        title: 'Add a Unity .gitignore before first commit',
        description:
          'Unity generates gigabytes of cache files inside `Library/`. Ignoring them keeps your repo tiny and fast.',
        commands: {
          windows: 'curl -sL https://raw.githubusercontent.com/github/gitignore/main/Unity.gitignore -o .gitignore\ngit init',
          mac: 'curl -sL https://raw.githubusercontent.com/github/gitignore/main/Unity.gitignore -o .gitignore && git init',
          linux: 'curl -sL https://raw.githubusercontent.com/github/gitignore/main/Unity.gitignore -o .gitignore && git init',
        },
        pitfall: 'Never commit the `Library/`, `Temp/`, or `Obj/` folders to Git.',
      },
      {
        id: 'uni-3',
        title: 'Keep C# scripts small & Inspector-friendly',
        description:
          'Use `[SerializeField]` private fields and ScriptableObjects so you can tune speeds, health, and damage right in the Inspector.',
        commands: {
          windows: 'mkdir Assets/Scripts/Config, Assets/Scripts/Player, Assets/Scripts/UI',
          mac: 'mkdir -p Assets/Scripts/Config Assets/Scripts/Player Assets/Scripts/UI',
          linux: 'mkdir -p Assets/Scripts/Config Assets/Scripts/Player Assets/Scripts/UI',
        },
        pitfall: 'Tell the AI not to call `GameObject.Find()` inside `Update()`—it kills frame rate fast.',
      },
    ],
  },
  {
    id: 'extension',
    title: 'Chrome Extension (Manifest V3)',
    subtitle: 'Build a lightweight browser utility you can load locally in 2 minutes.',
    timeEstimate: '10–15 min',
    level: 'Beginner Friendly',
    steps: [
      {
        id: 'ext-1',
        title: 'Create your Manifest V3 folder',
        description:
          'Chrome no longer accepts Manifest V2 for new extensions. Start with a clean Manifest V3 `manifest.json`, `popup.html`, and `popup.js`.',
        commands: {
          windows: 'mkdir my-extension\ncd my-extension\nNew-Item manifest.json, popup.html, popup.js -ItemType File',
          mac: 'mkdir -p my-extension && cd my-extension && touch manifest.json popup.html popup.js',
          linux: 'mkdir -p my-extension && cd my-extension && touch manifest.json popup.html popup.js',
        },
        pitfall: 'Old AI training examples sometimes suggest `background.scripts` or Manifest V2—always ask for Manifest V3.',
      },
      {
        id: 'ext-2',
        title: 'Load unpacked in Chrome / Edge',
        description:
          'Open `chrome://extensions`, enable Developer mode (top right), click "Load unpacked", and pick your folder.',
        commands: {
          windows: 'Start-Process "chrome://extensions"',
          mac: 'open -a "Google Chrome" "chrome://extensions"',
          linux: 'google-chrome "chrome://extensions"',
        },
        pitfall: 'After editing `manifest.json`, click the reload icon on your extension card in `chrome://extensions`.',
      },
      {
        id: 'ext-3',
        title: 'Request minimal permissions',
        description:
          'Only ask for the exact permissions you need (like `storage` or `activeTab`). Store user settings in `chrome.storage.local`.',
        commands: {
          windows: 'git init\ngit add .\ngit commit -m "feat: initial manifest v3 extension"',
          mac: 'git init && git add . && git commit -m "feat: initial manifest v3 extension"',
          linux: 'git init && git add . && git commit -m "feat: initial manifest v3 extension"',
        },
        pitfall: 'Never bundle private API keys inside a Chrome extension—anyone can inspect extension source code.',
      },
    ],
  },
];
