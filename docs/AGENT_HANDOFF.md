# Hammer Agent Handoff - 2026-11-30

## Latest (2026-11-30): touch grass live
- **New piece `/work/interactive-playable/touch-grass`**: a three.js sprite-stack roguelite about looking up from your phone (five parks, a daily park, phone, keys and gamepad). The detail page iframes the static Vite build in `public/work/interactive-playable/touch-grass/` (built with `base: './'`, so it runs at any path).
- Source in `games/touch-grass/` (text only; its `public/` art and audio stay on disk, see its `.gitignore`). Rebuild: `cd games/touch-grass && npm ci && npm run build`, then copy `dist/` over the public folder. `npm test` runs the sim tests and `node tools/balance.ts 100 1` runs the balance bot. `games/` is excluded from the site's tsconfig, eslint and `.vercelignore`.
- Balance at ship (Hammer: "too hard … needs more life or a way to recharge it", "don't make it too easy"): 3 cracks, and every grass patch touched mends one. The bot wins 78% of day-1 runs, up from 50%.
- Credits: loktar's sprite-stack-animation kit and pixelfx (both MIT, `public/licenses/`).
- A new detail piece needs its key in `DETAIL_READY_KEYS` (`lib/works.ts`). Without it the page is never prerendered, and a same-named folder in `public/` answers the route instead: the first touch grass deploy served the game's own index.html at the detail URL.

## Earlier (2026-11-30): sting machine live
- **New piece `/work/motion-graphics/sting-machine`** (first in motion graphics): type a brand, pick one of six styles, a six-second logo sting is drawn live in canvas with an ElevenLabs sound-effect sting; download records the canvas and sound with the browser's MediaRecorder (MP4 in Chrome/Safari, WebM fallback).
- Assets in `public/work/motion-graphics/sting-machine/`: `styles.js` (six `draw(g, t, brand)` styles, each keyed to its sting's measured hit), `kit/` (moodreel kit modules, MIT), `fonts/` (OFL, licences beside them), `sound/`, poster and stills. Loaded only after "open the machine" (`components/StingMachine.tsx`, dynamic `import` with `webpackIgnore`).
- Source and test renders: skills test T5, `~/Desktop/vibe/_tests/linkdump-2026-11-28/T5-sting/` (`NOTES.md`). Never synthesize sound in code (Hammer, 2026-11-30).


## Latest (2026-11-28): set blocking live; miniature v02 (`06cfd49`)
- **New piece `/work/interactive-playable/set-blocking`** (moved from vfx + cgi on Hammer's call; the old URL 308s), after car wash: the N4 rooftop stair landing (Blender 5.3, procedural only), with its Cycles lighting and grade baked into six WebP atlases (`landing.glb`, 2.8 MB). `components/SetBlocking.tsx` is a poster-first, click-to-load three.js viewer:
  - 16–85 mm lenses on a 36 mm sensor, thin-lens depth of field from a depth pre-pass, tap to rack focus, f/1.4–11;
  - frame lines at 16:9, 1.85 and 2.39; "frame it" saves shots; six starter shots from `manifest.json`;
  - drag to pan; WASD or two fingers to move; Q/E to boom; raycast collision;
  - live on top of the bake: the bulb (bloom), a door haze glow and shaft, `FogExp2` on the outdoor materials only, a blurred floor `Reflector`, and grain and vignette after `OutputPass`.
- **Rebuild the set:** in `~/Desktop/vibe/_tests/linkdump-2026-11-13/N4-blender-film`, run `scripts/bake_for_web.py` (128 samples, about 8.5 min on the Mac GPU), then `scripts/package_web.py BAKE_DIR public/work/interactive-playable/set-blocking`. The packager writes the GLB, `sky.webp` and the manifest (shots are in three.js coordinates).
- **Miniature v02:** the train no longer leaves its rails on the wide curves (`trackClash()` probe in `films/miniature-desk/miniature.html`).
- **Miniature v03 (window flicker):** in the flat views the camera sits about 800 m back, and with `near` capped at 1 m the facade glass (4.5 cm proud of the wall) z-fought. Window bands flipped to brick from frame to frame, and at 9 s a whole facade lost its windows. `place()` now sets `near` from the model's bounds (`SBOX`). Re-rendered as v03: the band is steady, the seam SSIM is 0.996, the motion check passes, and blink peaks at 0.14%.
- **Miniature load:** `MiniatureLoop` fetches the loop only after load, plus a 1.5 s settle, and only when in view; phones get `-720.mp4` and the poster is WebP. Lighthouse mobile live: 94 / 96 / 100 / 100 (was 84 performance). Set blocking live: 95 / 96 / 100 / 100. Lighthouse runs locally from `~/Desktop/vibe/_tools/lighthouse` (13.6.0, audited), because the PSI API quota runs out.
- **Verified:** typecheck, lint, verify:seo and build pass. 60 fps in headless Chrome with no console errors; keyboard-only works under reduced motion; no overflow at 390.

## Latest (2026-11-27, later): harbour added to code animation (`0256d2c`)
- **Eighth short on `/work/film-animation/code-animation`:** an ink-line harbour at dawn, 20 s at 1080p30 (2.2 MB). It's credited on the page to the line-art-animation skill by JDhruv14. The works blurb, llms files and agents.json now say eight shorts.
- **Source** stays in the skills test folder, `_tests/linkdump-2026-11-13/N7-line-art/proj/examples/harbour/` (`?debug&film`, captured with `scripts/capture.ts`).
- **Verified:** typecheck, lint, verify:seo and build pass; 1440 and 390 show no overflow; live 200 for the clip, poster and page; Vercel READY at `0256d2c`; ssoProtection null.

## Latest (2026-11-27): miniature live (`c3f27d7`)
- **New piece `/work/film-animation/miniature`**, after stop motion. It's a 10 s three.js perspective-illusion loop: a New York block in flat telephoto turns out to be an HO-scale model town on a desk. The rooftop tank is a stave mug, the spires are pencil stubs, the crane is the desk lamp, and the window is the sky.
- **Source and render:** source in `films/miniature-desk` (`miniature.html`, page contract `window.render(ms)`); `node render_smooth.mjs miniature.html out.mp4 --fps=30 --to=10` takes about 18 min. The build script lives in the skills session scratchpad; the HTML is the source of truth now.
- **Page:** `MiniatureLoop` (`components/MiniatureLoop.tsx`) autoplays muted and on a loop, and holds on the poster with controls under reduced motion. Card art is `MiniatureDesk` in `PieceArt.tsx`. JSON-LD VideoObject, llms files and agents.json are updated.
- **Verified:** typecheck, lint, `verify:seo` and build all pass. Headless checks at 1440 and 390 show no overflow and the video playing. Live returns 200 for the page, the mp4 (11.4 MB, metadata preload) and the poster. The sitemap and llms list it. Vercel is READY at `c3f27d7` and `ssoProtection` reads back null.
- **Open:** Lighthouse mobile on the new route is unverified. The PageSpeed Insights API returned "quota exceeded" (shared anonymous daily quota). Re-run it, or use a local Lighthouse once one is audited.

## Previous (2026-11-21)

## Latest (2026-11-21): copy pass, no costs, storyboard retired
- **Rule (Hammer):** public copy never states costs (no dollar figures, spend, call counts), names headline tools only, and credits third-party skills as "made by hammer with the <skill> skill by <author>". Recorded in AGENTS.md "Cost guardrails".
- Detail pages, pipeline visualizer (cost/time fields removed from `lib/pipelines.ts`), colophon, about, contact, llms files, agents.json and `public/memories/jeff.md` went through a no-ai-slop and sauce-trim pass. Toast credits lemo-animi as a tool (CC BY-NC needs the credit); the projector reveal now credits anatomy-reveal by Ann Nguyen.
- **prompt-to-storyboard retired:** piece, demo component, `app/api/demos/*`, `lib/demo-*` and sample image deleted; the route 308s to `/work/interactive-playable`. 28 live detail routes.
- **Open, needs Hammer's OK:** delete the Vercel firewall rule "storyboard per ip" and the `EVOLINK_API_KEY` / `HAMMER_DEMOS_ENABLED` env vars (plus the five unused env vars already parked in the vault). Whether Claude Code should come back on piece fact rows (it stays on the colophon).

## Latest (2026-10-21, end of session): roadmap renumbered, shooter spun out
- `content/work/_backlog.md` was renumbered from 1 (the old-to-new map is at the top of Open items). Pieces: 1 code animation, 2 Breakwater, 3 world model (Chisel), 4 anime short, 5 3D short, 6 isometric card plates (someday), 7 Solaris (waits on access), 8 external SEO (needs Jeff's access), 9 slopocalypse (its own repo). Lab: L1 ACE-Step blind listen (Jeff's ears), L2 nested worlds (ready to build), L3 Genjutsu (his clip), L4 Viggle (his key), L5 VirtuCamera (he buys it).
- **slopocalypse:** a DOOM-style browser shooter where the demons are AI slop. It lives in `~/Desktop/vibe/slopocalypse` (private GitHub, plan in its `docs/PLAN.md`). Not a hammer priority. Never "Doom" in its name. The shelved Backrooms plan and research: `games/backrooms/PLAN.md`.
- **Sunra:** now Studioly ROADMAP Next item 1 (move every model it carries, no paired test). Lab L4 is gone from here.
- **Card plates:** stay flat. The isometric mock is in `figures/card-mocks/car-wash-anatomy/` (item 6).

## Earlier 2026-10-21: car wash, wordmark boards, card plate mockups
- **Car wash live** (`3d68c4a`) at `/work/interactive-playable/car-wash`, third in the category: a playable
  Colorfigures tunnel wash. The steps are pay (basic or deluxe), pull in, wash and drive off, then next car.
  Each station changes the car only as it passes: foam, side and top brushes, rinse, wax, tire shine, blowers.
  - The source is `figures/car-wash/car-wash.html`, with the engine vendored in `core.js` (MIT, `/licenses/colorfigures.txt`).
  - Rebuild with `python3 ~/.claude/skills/colorfigures/scripts/build.py figures/car-wash/car-wash.html public/work/interactive-playable/car-wash/car-wash.html`.
  - The detail page frames the built page in `components/figures/car-wash/CarWashFrame.tsx`. The iframe grows to the figure's last element.
  - Screenshot states: `?stage=paid|loaded|wash&t=0.4|done|parked&wash=basic|deluxe`, plus `?press=Pay>Deluxe@300,...`.
- **Wordmark boards** (`f35554b`): the recommended badge no longer overlaps the meta label, and direction B now
  says technologist. Both pickup items are closed.
- **Row 27 deleted** (Jeff, after the look-into). Card plate styles were mocked up instead; Jeff kept the flat plates.

## 2026-10-20: lab track
- New roadmap section "Lab track (Jeff 2026-10-20)" in `content/work/_backlog.md`, rows L1–L8, from a link
  triage in the skills repo (new `viggle-api` and `sunra-api` skills; Spark, cinetic and opuscar merges). Jeff's
  order: small items, then L4, then L5–L8. Jeff 2026-10-20: "we can continue in there with the next items on the
  roadmap".
- **L1 live** (`fbf0586`): `@sparkjsdev/spark` 2.4.0 on the splat viewer; local prod build renders at 1440 and 390,
  live viewer reaches its loaded state. Live WebGL screenshots hang in the Playwright browser; read pixels in the
  page (`canvas.toDataURL` with `preserveDrawingBuffer`) or check state instead.
- **L2:** ACE-Step blind pack waits on Jeff's listen
  (`~/Desktop/vibe/studioly/projects/the-gunfight/07-score/blind-acestep-v01/`).
- **L3 done:** Pi3 0.205 m vs `track_camera.py` 3.45 m on R4 s02; Pi3 weights are non-commercial, research only.
- **L8 research done:** scale carries through `SparkPortals`; shrinking renders soft (shared LoD). Plan and fixes:
  `~/Desktop/vibe/atlas/docs/nested-worlds-test.md`. Test page (git-ignored): `scratchpad/nested-portal-v01/`.
- **Next pickup:** whichever of these Jeff unblocks first: L4 Sunra paired take (needs `SUNRA_KEY`), L5 Genjutsu
  (needs his 6–8 s prop clip), L6 Viggle test (needs `VIGGLE_API_KEY`), L7 VirtuCamera (he buys it); or the L8 build
  (worlds from Marble export, Viggle or our Blender sets). Row 27 (brand illustrations) is still first in the main
  priority list once the lab track is set aside.

## 2026-10-18
- Later (`0d874e2`): pipeline visualizer adds short film, film to splat and
  still to ar (receipts from the project ledgers); creative skills shows six
  skills Jeff picked (never model-prompting skills, ask first); new
  `pipelines-tools/qc-by-measurement`; vfx summary mentions AR; storyboard is
  "rate-limited", not "capped". Next session starts with backlog row 27 (the
  Hammer brand illustration look-into). All visualizer tool labels now fit
  their node boxes.
- Atrium order (`951b965`): film-animation, vfx-cgi, interactive-playable,
  motion-graphics, brand-systems, websites, pipelines-tools.
- Splat v03 (`b4f441d`): the "thing in the distance" was a north-west
  hillside patch that only 3 of 234 training views saw; it trained black
  and yellow. `splat/scripts/render_views.py --viewer-shell` adds 70 views
  on the web viewer's own low orbit; live asset `gunfight-street-v03.sog`.
- Humpback in AR (`/work/vfx-cgi/humpback-ar`): GPT Image 2.5 reference,
  Hunyuan 3D mesh, procedural spine skin and swim in Blender
  (`ar/whale/whale_rig.py`), 15 m life-size and 0.6 m tabletop. Every iOS
  browser goes through `rel="ar"` links (Chrome on iPhone fails the
  `relList.supports("ar")` check), Android through a Scene Viewer intent,
  desktop shows a QR. Jeff confirmed on iPhone that the skinned USDZ swims
  in Quick Look. Hero loop from `ar/whale/render_loop.py`.
- Blender look-dev deleted (308 to /work/vfx-cgi). vfx + cgi order: neural set
  capture, humpback in ar, environment swap.
- Open: rig cleanup (spine
  joints sit below the centreline because slice medians include the fins,
  fin bones sit off the fins; v03 shipped as approved); a device retest of
  Chrome on iPhone against the live page.

## 2026-10-17 (live through ae2c6b1)
- Motion reel: Chain Reaction (`hammer-reel-v04`, 66 s, 24p) replaces v3 at
  `/work/motion-graphics/reel`. Source in `films/motion-reel`.
- Sushi Scramble (`ff7149a`): a three.js third-person sushi shooter, first in
  interactive + playable (`/work/interactive-playable/sushi-scramble`). Code
  in `lib/games/sushi-scramble`, `components/games/sushi-scramble`; source
  prompts, scripts and ledger in `games/sushi-scramble`. Dot discipline is
  deleted. Never call the game "Ringworld" (its working name).
- Storyboard demo (`ae2c6b1`): Evolink `gpt-image-2.5-sunburst`, 16:9,
  medium, about 21 s. `EVOLINK_API_KEY` is a sensitive Vercel production env
  var. Redis, the $1 daily cap and fal are gone. The per-IP limit is the
  Vercel Firewall rule "storyboard per ip" (2 POSTs per IP per 10 min, 429);
  see AGENTS.md "Cost guardrails". The old UPSTASH_*, DAILY_API_BUDGET_USD and
  HAMMER_FAL_KEY env vars were deleted.
- Open: Sushi Scramble untested by a human on a touch device; backlog rows 18
  and 21–25.

## 2026-10-11 (commit 136d82f, history)
- Categories, in atrium order: film-animation, vfx-cgi, motion-graphics,
  brand-systems, websites, interactive-playable, pipelines-tools (7). The
  agents + digital twins category is gone and 308s to `/work`.
- New `film-animation/code-animation`: an 85s reel (all five films back to back, hard cuts) plus the five films from
  `~/Desktop/vibe/animation/finals` (web encodes in
  `public/work/film-animation/code-animation/`). The masters stay in the
  animation repo.
- Removed: the applicant, animated short, audio reactive overlays, prompt
  library, consistency lab, talk to a character. Kira lives on only as
  brand-systems/kira and websites/kira.
- The storyboard demo ran on fal then; superseded 2026-10-17 (Evolink).
- Media may always be committed in this repo (see AGENTS.md).
- Later the same day: comfyui outfit morph deleted (308 to `/work/vfx-cgi`),
  blender look-dev moved last on vfx + cgi, ICM teaser moved first on motion
  graphics. 22 detail routes.
- Open: a new Blender piece to replace the look-dev pipeline (backlog row 18);
  the unused Vercel env vars `HAMMER_KIRA_WEB_CHAT_API_KEY`, `HAMMER_KIRA_LORA_URL`,
  `HAMMER_KIRA_CHAT_MODEL` and `HAMMER_STORYBOARD_MODEL` can be deleted
  (Jeff's call).

The 2026-09-10 handoff below is history.

## 2026-09-10 handoff

## Status
Jeff retitled: **Creative Technologist** (was AI Producer). The retitle
shipped this session, deployed to production and verified live, then
**committed and pushed** (origin/main is current). Two standing operator
rules added to AGENTS.md: the Artlist × Sony pitch is permanently
do-not-publish, and no current-employer information appears on any public
site surface (about/metadata/JSON-LD carry role and craft only).

## What Shipped

### 1. Retitle: ai producer → creative technologist (every public surface)
- `lib/seo.ts`: SITE_TITLE, descriptions, keywords ("Creative Technologist"
  primary; "AI Producer"/"AI producer portfolio" kept as legacy secondary
  keywords), Person JSON-LD `jobTitle: "Creative Technologist"`, all route
  metadata templates. `SITE_LAST_MODIFIED` bumped to 2026-09-10 (was stale at
  2026-07-16). Hardcoded CreativeWork `datePublished: 2026-05-13` removed
  (real dates live in the VideoObject branches).
- UI: EntryHall h1/aria/tagline, HeroWordmark aria-label, about "currently"
  (now "creative technologist, building generative production pipelines..."),
  layout comments + console banner, social-image line, design-system
  WallPlate specimen, storyboard demo prompt.
- Agent surfaces: llms.txt, llms-full.txt (role, positioning terms, entity
  facts), agents.json, memories/jeff.md (recounted 97% - 2,138/2,200).
- Brand: BRAND_GUIDE.md + BRAND.html tagline "hammer. creative technologist."
  (+ compiled mirrors under public/work/brand-guides/hammer/), wordmark.svg
  caption "creative / technologist" + labels, direction-b desc.
- `scripts/verify-seo.mjs` expected string updated to match.
- AGENTS.md positioning line updated.
- SPEC.md and RESEARCH.md intentionally untouched (historical docs).

### 2. Runway Solaris backlog note
- `content/work/_backlog.md` row 17: future generative-interface piece under
  interactive-playable once Solaris (Interface World Model, announced
  2026-08-31, early access only) has access/API.

### 3. Audit fixes (full design/copy audit this session)
- Em-dashes removed from rendered prose: coefficient blurb, applicant strip,
  two VideoObject names (now colons).
- Over-25-word sentences split: agents-digital-twins + vfx-cgi category
  summaries, agentify description, DEFAULT_DESCRIPTION.
- Product-name casing normalized in prose: Spotify, GPT Image 2, Seedance 2.0,
  MiniMax H3, Kira, Studioly. ICM blurb anchored ("teaser for the ICM film").
  KiraAgentDetail aside rewritten to describe the work, not the page.
- Code hygiene: dead ternary in AtriumCanvas collapsed; dead
  `websites/hammathyme` PieceArt key removed; MotionReelDetail video gained
  aria-label; wordmark dot is now a real `<button>` (keyboard-accessible,
  cinnamon focus-visible ring via `.dot-trigger` in globals.css, zero visual
  change) in both Wordmark and HeroWordmark.

## Verification
- `lint`, `typecheck`, `verify:seo`, `build`, `git diff --check` — all pass.
- Headless spot-checks (local prod build): `/`, `/about`, `/contact`, `/work`,
  category + detail routes at desktop + 390px mobile, zero overflow; only
  console errors are local-only `_vercel/insights` 404s (expected off-Vercel).
- Production deploys verified live: title `hammer · creative technologist`,
  about "currently" line (no employer), Person JSON-LD Creative Technologist
  with no worksFor, llms.txt/llms-full.txt/agents.json new role, OG image
  200, all key routes 200. ssoProtection read back null after each deploy.
  Remaining live "ai producer" strings are only the intentional legacy SEO
  keywords.

## Open Items
- Deferred simplifications (real, need their own reviewed pass): consolidate
  the nine near-identical detail components in
  `app/work/[slug]/[piece]/page.tsx` into one data-driven renderer (~500
  lines); merge DetailMetaBar/DetailHeader; design-system-only components
  (WallPlate, Figure, SplitText, ScrollReveal, StaggerChildren) either delete
  with the page or mark internal-only; export brand hex constants shared by
  social-image.tsx/layout.tsx.
- Breakwater restart → future film-animation piece to replace the applicant
  sub.
- Deferred from earlier sessions: 74MB ICM video storage strategy, per-piece
  OG images, GSC indexing requests (needs Jeff's access).
