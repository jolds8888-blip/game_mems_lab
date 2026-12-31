<div align="center">

<p align="center">
  <img src="assets/hero-banner.svg" alt="Meme Lab: Isotope Evolution Hero Banner" width="100%" />
</p>

<h1>Meme Lab: Isotope Evolution - WebGL Physics Arcade, Smart Radio &amp; Go / Cloudflare Backend</h1>

<p>
  <strong>A high-juice 20-stage Suika-style physics merge arcade ("v2.5.1 Techno AI &amp; Go Monolith") engineered with PixiJS v7, fixed-step Matter.js, live Skin Pack hot-swap, 6-skin Techno AI Smart Radio (Base / Server / Local MP3), Anti-Cheat 2.0 sessions, Web Guest Auth, and Go + Cloudflare D1 Edge.</strong>
</p>

<p>
  <a href="https://mems.pages.dev/"><img src="https://img.shields.io/badge/Live_Demo-mems.pages.dev-00E5FF?style=for-the-badge&logo=cloudflarepages&logoColor=white" alt="Live Demo"></a>
  <a href="#2-multi-layer-security--anti-tamper-shield"><img src="https://img.shields.io/badge/Security-Sealed_Config_%2B_HMAC-FFB020?style=for-the-badge" alt="Security"></a>
  <a href="#3-cloudflare-edge-backend-pages-functions--d1"><img src="https://img.shields.io/badge/Backend-Cloudflare_D1_%2B_Workers-FF2E93?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Cloudflare D1"></a>
  <a href="#4-cross-platform-delivery--sha-256-releases"><img src="https://img.shields.io/badge/Desktop-Win_%7C_Linux_%7C_macOS-A4E35B?style=for-the-badge&logo=electron&logoColor=white" alt="Cross-OS"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/Showcase-Docs_%26_Snippets_(MIT)-6366f1?style=for-the-badge" alt="License"></a>
</p>

<p>
  <a href="https://github.com/jolds8888-blip"><img src="https://img.shields.io/badge/Developer-Dmitry-10b981?style=flat-square" alt="Developer Dmitry"></a>
  <a href="https://t.me/cutflow_studoi"><img src="https://img.shields.io/badge/Telegram-Channel-06b6d4?style=flat-square&logo=telegram&logoColor=white" alt="Telegram Channel"></a>
  <a href="https://discord.gg/rGnzpbbUn"><img src="https://img.shields.io/badge/Discord-Community-5865F2?style=flat-square&logo=discord&logoColor=white" alt="Discord"></a>
  <a href="https://github.com/jolds8888-blip"><img src="https://img.shields.io/badge/GitHub-@jolds8888--blip-0f172a?style=flat-square&logo=github&logoColor=white" alt="GitHub"></a>
</p>

<br/>

> **Repository Scope Notice:** This repository (`game_mems_lab`) is the **public showcase, architecture guide, reference code snippets, and verified release hub** for **Meme Lab: Isotope Evolution**. The commercial/private source code lives in a private repository (`game_memS`) and ships to production via sealed/obfuscated builds and Cloudflare Edge verification.

</div>

---

## One Engine. Three Synchronized Surfaces.

<p align="center">
  <img src="assets/architecture-banner.svg" alt="Meme Lab System Architecture" width="100%" />
</p>

Most browser mini-games either break when resized on phones, collide audio channels when background music plays, or ship plaintext client configs that anyone can clone and rebrand in 30 seconds.

**Meme Lab** solves every layer cleanly from one modular codebase:

- **Web &amp; Promo Showcase ([mems.pages.dev](https://mems.pages.dev/)):** Obsidian + Cyberpunk interactive landing page, full 20-level Meme-Dex inspector (`classic_meme` / `cyber_alt` live preview), engineering DevBlog, live reactor demo, and global/chat/today D1 leaderboard.
- **Telegram Mini App &amp; Mobile WebView:** Dynamic `getPlayfieldMetrics()` recalculates walls, `floorY`, HUD clearance, and proportional `ballScale` across 320px phones, OLED viewports, and landscape screens without restarting your active run.
- **Cross-Platform Desktop (`Electron` + CI):** Automated GitHub Actions builds portable binaries for **Windows (`.exe`)**, **Linux (`.AppImage`, `.deb`)**, and **macOS (`.dmg`, `.zip`)** with `SHA256SUMS.txt` verification.

---

## At a Glance: Meme Lab Engineering

| Metric | Value | Why It Matters |
| :--- | :--- | :--- |
| **Rendering &amp; Physics** | `PixiJS v7.3.3` + `Matter.js 0.19.0` | Smooth 60 FPS WebGL canvas decoupled from rigid-body circle physics |
| **Offline Resilience** | Bundled `libs/` + Vector Fallbacks | Starts instantly even offline or behind strict WebView CSPs |
| **Evolution Chain** | `20` stages (`r: 13px -> 105px`) | From `Chill Guy` to `Glitch Cat`, `AGI Brain`, `Zen Capybara` &amp; `Singularity` (Ascension ×2) |
| **Audio Subsystem** | `15` Smart Radio tracks + SFX filter | Auto-ducks overlapping BGM and routes SFX cleanly via whitelist |
| **Edge Backend** | `Cloudflare Pages Functions + D1` | Zero-cost global leaderboard, daily quests, telemetry &amp; Telegram HMAC auth |
| **Build Security** | Sealed `app.core.js` + Domain/TG Gate | Eliminates plaintext `config.js` edits in production web bundles |

---

## Core Modules &amp; Engineering Highlights

### 1. Responsive Physics Arena &amp; Smart Radio Engine
- **Adaptive `ballScale` &amp; Safe Zones:** `getPlayfieldMetrics()` reads live `100dvh` viewport bounds, mobile bottom bar height, and HUD clearance so balls never spawn behind buttons or clip below the bottom dock.
- **Zero-Crash Texture Loader:** If any sprite fails to load, procedural `PIXI.Graphics` generates glowing level rings dynamically.
- **Conflict-Free 15-Track Radio:** Starting Smart Radio automatically pauses ambient BGM, syncs vinyl disc rotation + marquee track names + slider fills (`--val`), and protects SFX volume independently.

<details>
<summary><strong>Inspect Reference Viewport &amp; Playfield Scaling Snippet</strong></summary>

See [`examples/playfield_metrics.js`](examples/playfield_metrics.js) for how `Meme Lab` preserves proportional circle physics from `320x568` phones up to `4K` monitors.

</details>

### 2. Multi-Layer Security &amp; Anti-Tamper Shield

<p align="center">
  <img src="assets/security-banner.svg" alt="Meme Lab 3-Layer Security Shield" width="100%" />
</p>

To prevent clones from downloading static HTML files and swapping developer links inside `config.js`:

1. **Sealed Production Bundle (`build-protected.mjs`):** Production builds merge `config.js + client-guard.js + logic.js` into a single `app.core.js`, stripping standalone plaintext config files and applying control-flow obfuscation.
2. **Runtime Brand Integrity Check:** Critical developer handles and origin rules are cross-hashed inside the game loop; unauthorized tampering triggers lock/degradation.
3. **Domain Lock &amp; Optional Telegram-Only Gate:** Production builds verify `location.hostname` against approved domains (and can lock dedicated Mini App domains to Telegram WebView).
4. **Edge Cryptographic Verification (`BOT_TOKEN` stays off-client):** Scores, quests, and cloud saves submitted to `/api/leaderboard` are verified on Cloudflare Edge using **Telegram `initData` HMAC-SHA256** plus server-side duration/rate anti-cheat checks.

<details>
<summary><strong>Inspect Reference Cloudflare Edge Telegram HMAC-SHA256 Verifier</strong></summary>

See [`examples/cloudflare_tg_hmac.js`](examples/cloudflare_tg_hmac.js) for the zero-dependency Web Crypto (`crypto.subtle`) verification used by the Edge backend.

</details>

### 3. Cloudflare Edge Backend (Pages Functions + D1)
Hosted directly alongside the static game on Cloudflare Pages (`mems.pages.dev/api/*`):

- **`GET /api/health`** - Checks SQLite WAL / D1 binding, Telegram secret readiness, and runtime status.
- **`POST /api/session/start` &amp; `GET / POST /api/leaderboard`** - Mandatory single-use HMAC session tokens + Global / Chat / Daily leaderboards backed by SQLite WAL (Go) or Cloudflare D1 with Telegram `initData` HMAC, Web Guest auth, and anti-cheat score sanity checks.
- **`GET / POST /api/daily`** - Deterministic UTC daily isotope quests with reward points synced for both Telegram and `[WEB]` players.
- **`GET /api/playlists` &amp; `/music/*`** - Dynamic playlist scanner serving extra server MP3/OGG/WAV folders and Cloudflare R2 manifests cleanly into Smart Radio.
- **`GET / POST /api/telemetry`** - Live global synthesis counters (total runs, Gigachad / Mars / Singularity unlocks) displayed directly on the showcase portal.

### 4. Cross-Platform Delivery &amp; SHA-256 Releases
- **29-Page Portal, Telegram Mini App &amp; Store-Safe Builds:** `npm run build:site`, `npm run build:tg`, `npm run build:store`, `npm run build:itch`.
- **Self-Hosted Go Monolith (Docker + SQLite WAL):** Multi-stage non-root Docker + single static Go binary serving the portal, web game, SQLite WAL API, and custom music playlists.
- **Desktop Packaging (`Electron`):** Sealed `dist-desktop/` build packed into `.exe`, `.AppImage`, `.deb`, `.dmg`, and `.zip` paired with `SHA256SUMS.txt` checksums (zero plaintext `config.js` in desktop packages).

---

## Ecosystem Suite

Explore other production AI automation, MCP, and systems repositories by [`@jolds8888-blip`](https://github.com/jolds8888-blip):

- [**`cutflow-studio`**](https://github.com/jolds8888-blip/cutflow-studio) - Non-Destructive Rust NLE, AI Cinema Engine &amp; 125+ Tool MCP Content Factory ([Live Site](https://cutflow-ai.pages.dev/))
- [**`agy-mission-control-v2`**](https://github.com/jolds8888-blip/agy-mission-control-v2) - Telegram Director for Antigravity 2.0 with Voice STT &amp; parallel worker pools
- [**`n8n-ai-cost-guard`**](https://github.com/jolds8888-blip/n8n-ai-cost-guard) - Zero-dependency Go LLM firewall, daily USD budget caps &amp; prompt loop circuit breaker
- [**`ast-context-slicer`**](https://github.com/jolds8888-blip/ast-context-slicer) - Zero-dependency Python AST MCP server cutting LLM token usage by 89.3%

---

## Community &amp; Official Channels

<div align="center">

| Channel | Purpose | Link |
| :--- | :--- | :--- |
| **Live Web &amp; Showcase** | Play online, inspect Meme-Dex &amp; DevBlog | [**mems.pages.dev**](https://mems.pages.dev/) |
| **Developer** | Custom builds, partnerships &amp; support | **Dmitry** |
| **Telegram Channel** | Release notes, devlogs &amp; AI factory updates | [**@cutflow_studoi**](https://t.me/cutflow_studoi) |
| **Discord Community** | Discussions, feedback &amp; ecosystem hub | [**discord.gg/rGnzpbbUn**](https://discord.gg/rGnzpbbUn) |

<br/>

Built with PixiJS, Matter.js, Cloudflare Edge &amp; Electron by <strong>Dmitry</strong> (<a href="https://github.com/jolds8888-blip"><code>@jolds8888-blip</code></a>)

</div>
