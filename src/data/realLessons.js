/**
 * Real-world post-mortem lessons and interactive pre-launch checks
 * distilled from indie software, AI runtime, and game shipping failures.
 */

export const LESSON_CATEGORIES = [
  'All',
  'Release',
  'AI Runtime',
  'Browser UX',
  'Launch Config',
  'Safety',
  'Game Arch',
];

export const REAL_LESSONS = [
  {
    id: 'broken-listing-urls',
    category: 'Release',
    severity: 'Critical',
    title: 'Storefront & Listing URLs Returning HTTP 404 After Launch',
    whatHappened:
      'Public launch announcements and store metadata pointed to documentation, download, and privacy URLs that immediately returned HTTP 404 to early visitors and automated store reviewers.',
    rootCause:
      'Release commits stayed on an unpushed local branch, or asset links referenced nested subfolder paths that differed from the deployed static host root.',
    fix: 'Push release branches before tagging, normalize all listing links against the live deployment base URL, and run automated HTTP 200 link checks against every external URL in your store manifest.',
    preventionCheck:
      'Verify every URL in store listings, READMEs, and app manifests resolves with HTTP 200 from an incognito/external request after the final push.',
    tags: ['Release Hygiene', 'CI/CD', 'Storefront'],
  },
  {
    id: 'missing-platform-binaries',
    category: 'Release',
    severity: 'Critical',
    title: 'Bundled CLI Missing Target OS Binaries or Out-of-Sync Manifest',
    whatHappened:
      'Users on Apple Silicon, Intel macOS, or Windows failed on first launch because the distribution archive either omitted their platform binary or referenced a stale checksum/version in the package manifest.',
    rootCause:
      'The release script packaged only the maintainer’s host OS build and updated binary artifacts manually without validating the full target matrix (`darwin-arm64`, `darwin-x86_64`, `linux-x86_64`, `windows-x86_64`).',
    fix: 'Build all four target architectures in CI, assert each expected binary exists and executes `--version` before archiving, and generate manifest entries and checksums programmatically from the build output.',
    preventionCheck:
      'Confirm `darwin-arm64`, `darwin-x86_64`, `linux-x86_64`, and `windows-x86_64` binaries are present and match manifest checksums before publishing.',
    tags: ['Cross-Platform', 'Packaging', 'Release Matrix'],
  },
  {
    id: 'ai-json-and-eof-hangs',
    category: 'AI Runtime',
    severity: 'High',
    title: 'AI Endpoints Failing JSON Parse on Short Inputs & Hanging on EOF',
    whatHappened:
      'Structured AI endpoints crashed with raw `SyntaxError` JSON parse failures on brief or malformed user prompts, while CLI/pipe wrappers hung indefinitely when standard input reached EOF.',
    rootCause:
      'Prompt handlers assumed the model always returned valid JSON without schema/fallback recovery, and streaming stdin readers waited for a newline or explicit quit command instead of handling `end`/`EOF` events.',
    fix: 'Validate input length early, wrap model output parsing with fence-stripping plus deterministic retry/fallback objects, and attach explicit `stdin` EOF listeners that flush buffers and exit cleanly.',
    preventionCheck:
      'Test AI routes with 1-word inputs and truncated responses, and pipe empty/closed stdin (`< /dev/null`) into CLI tools to verify clean teardown.',
    tags: ['Structured Output', 'CLI Streams', 'Resilience'],
  },
  {
    id: 'sandbox-browser-traps',
    category: 'Browser UX',
    severity: 'High',
    title: 'Sandboxed Iframe Print Failures, Unhandled Clipboard Rejections & Double FX Math',
    whatHappened:
      'Inside embedded webviews and sandboxed iframes, `window.print()` silently did nothing, copy-to-clipboard buttons threw unhandled promise rejections, and multi-currency totals applied exchange rates twice.',
    rootCause:
      'Browser features blocked by iframe `sandbox` permissions (`allow-modals`, clipboard policy) were called without capability checks or `try/catch`, while pricing helpers converted already-converted display values.',
    fix: 'Detect blocked print/clipboard capabilities with graceful UI fallbacks (downloadable PDF/export or selectable text prompt), always `await` clipboard calls inside `try/catch`, and keep canonical prices in minor base units until final formatting.',
    preventionCheck:
      'Test print, clipboard copy, and currency calculations inside a strict sandboxed iframe (`sandbox="allow-scripts"`) and verify single-pass FX conversion.',
    tags: ['Webviews', 'Clipboard API', 'Currency Math'],
  },
  {
    id: 'placeholder-launch-configs',
    category: 'Launch Config',
    severity: 'Critical',
    title: 'Shipping `Id = 0` Placeholders and Empty Checkout URLs to Production',
    whatHappened:
      'Players and customers clicked purchase buttons on launch day only to encounter silent failures or dead links because product IDs were still `0` and checkout URLs were empty strings.',
    rootCause:
      'Development stubs (`productId = 0`, `checkoutUrl = ""`) lived alongside production configuration without startup assertions or environment-gated validation.',
    fix: 'Centralize monetization and endpoint config in a typed schema that throws at build or boot time in production mode whenever any required ID is `<= 0` or any external URL is blank.',
    preventionCheck:
      'Run a production-config assertion check confirming zero `Id = 0` stubs, placeholder keys, or empty checkout/webhook URLs remain.',
    tags: ['Monetization', 'Config Validation', 'Launch Gate'],
  },
  {
    id: 'ambiguous-target-ids',
    category: 'Safety',
    severity: 'Critical',
    title: 'Duplicate Project Names Causing Deployments to the Wrong Environment',
    whatHappened:
      'A routine deploy or database migration targeted a staging or duplicate-named project instead of production—or overwrote a live space—because operators matched by human-readable name.',
    rootCause:
      'Multiple environments shared near-identical display names, and deployment scripts resolved targets by fuzzy name lookup rather than immutable project/place IDs.',
    fix: 'Require explicit, immutable project/place IDs in deploy scripts and prompts, print the resolved ID plus environment badge before mutating state, and abort immediately on ambiguous matches.',
    preventionCheck:
      'Verify the exact immutable project/place ID and target environment name before running any publish, migration, or destructive command.',
    tags: ['Deployment Safety', 'Environment Guard', 'Zero Guesswork'],
  },
  {
    id: 'server-authority-early',
    category: 'Game Arch',
    severity: 'High',
    title: 'Client-Trusted Currency/Combat & Late Streaming/Memory Budget Testing',
    whatHappened:
      'Exploiters forged discovery, currency, and damage events from modified clients, while real devices hit severe frame drops and out-of-memory crashes once world assets scaled up.',
    rootCause:
      'Gameplay milestones prioritized client-side feel without server-side validation, and performance testing happened only on high-spec dev machines with streaming disabled.',
    fix: 'Enforce server authority for all currency grants, item discovery, and damage calculations from day one, and run automated memory/streaming budget checks on low-end target hardware early in production.',
    preventionCheck:
      'Audit every remote event/RPC for server-side validation and profile peak memory + asset streaming on target min-spec devices before feature freeze.',
    tags: ['Server Authority', 'Anti-Cheat', 'Memory Budgets'],
  },
];

export const PRE_LAUNCH_CHECKS = [
  {
    id: 'check-listing-urls',
    label: 'All public store, docs, and privacy URLs pushed & returning HTTP 200',
    detail: 'Confirm release commits are pushed and every manifest/listing link resolves cleanly.',
    category: 'Release',
  },
  {
    id: 'check-platform-binaries',
    label: 'All 4 OS/arch binaries packaged and manifest checksums synced',
    detail: 'Verify darwin-arm64, darwin-x86_64, linux-x86_64, and windows-x86_64 artifacts.',
    category: 'Release',
  },
  {
    id: 'check-ai-json-eof',
    label: 'AI parsers handle short/malformed outputs & CLIs exit cleanly on stdin EOF',
    detail: 'Test schema fallbacks on brief prompts and verify closed-pipe stdin teardown.',
    category: 'AI Runtime',
  },
  {
    id: 'check-sandbox-ux',
    label: 'Print, clipboard, and single-pass currency math tested in sandboxed iframes',
    detail: 'Guard window.print() and navigator.clipboard with try/catch fallbacks; store base units.',
    category: 'Browser UX',
  },
  {
    id: 'check-launch-configs',
    label: 'Zero Id = 0 placeholders or empty checkout/webhook URLs in prod config',
    detail: 'Fail fast on unset product IDs, gamepass IDs, or blank payment endpoints.',
    category: 'Launch Config',
  },
  {
    id: 'check-target-ids',
    label: 'Exact immutable project/place ID verified before any deploy or publish',
    detail: 'Never deploy by project display name alone when duplicate names can exist.',
    category: 'Safety',
  },
  {
    id: 'check-server-authority',
    label: 'Server validates currency/discovery/damage & streaming/memory budgets profiled',
    detail: 'Reject untrusted client state changes and benchmark min-spec memory usage early.',
    category: 'Game Arch',
  },
];
