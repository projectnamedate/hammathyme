/**
 * The 7 work categories shown on the /work atrium and their portfolio
 * contents. Each category is a collection of pieces; ready pieces open
 * /work/[category]/[piece] detail pages.
 *
 * Not every piece has a detail route yet. In-production pieces still render as
 * deliberate slots rather than empty grid cells.
 */

export type PieceStatus = "live" | "in-production" | "coming-soon";

export type Piece = {
  slug: string;
  title: string;
  year: string;
  client?: string;
  blurb?: string;
  status: PieceStatus;
  tint?: string;
};

export type BrandGuideProfile = {
  slug: string;
  title: string;
  status: string;
  source: string;
  description: string;
  evidence: string[];
  swatches: { label: string; value: string }[];
  guideUrl: string;
  guideLabel: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  capability: string;
  capabilityLabel: string;
  year: string;
  client: string;
  summary: string;
  /** background tint for the placeholder card on the atrium */
  tint: string;
  /** the editorial hero title — first line plain, second line italic */
  hero: { main: string; italic: string };
  /** portfolio contents inside this category */
  pieces: Piece[];
  /** optional source-guide dossiers for brand systems */
  brandGuides?: BrandGuideProfile[];
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "film-animation",
    title: "film + animation",
    capability: "visual-media",
    capabilityLabel: "film + animation",
    year: "2026",
    client: "selected",
    summary:
      "narrative film and animation made with ai: the Equinox spot with Angry Gods, the gunfight, an Aesop fable drawn in code, eight stop-motion shorts in clay, paper, tin, felt, cardboard, wood, crochet and fabric, and a miniature new york block on a desk.",
    tint: "var(--bloodlust)",
    hero: { main: "film", italic: "+ animation" },
    pieces: [
      {
        slug: "equinox",
        title: "equinox campaign",
        year: "2026",
        client: "Equinox / Angry Gods",
        blurb:
          "campaign spot for Equinox with Angry Gods: AI culture chaos against the human body as proof.",
        status: "live",
        tint: "#332825",
      },
      {
        slug: "the-gunfight",
        title: "the gunfight",
        year: "2026",
        blurb:
          "a 92-second western comedy short: two old gunfighters, one empty street, and a draw nobody saw coming. Seedance 2.5 takes on a 35mm print look.",
        status: "live",
        tint: "#3A2320",
      },
      {
        slug: "code-animation",
        title: "code animation",
        year: "2026",
        blurb:
          "the north wind and the sun, an aesop fable drawn entirely in code, plus eight shorts: a linocut, painted 2d, a gpu painter, fframes, three.js with a paint pass, and an ink-line harbour.",
        status: "live",
        tint: "#575F68",
      },
      {
        slug: "stop-motion",
        title: "stop motion",
        year: "2026",
        blurb:
          "eight 20-second stop-motion shorts, one per material: clay, papercraft, tin, felt, cardboard, wood, crochet and fabric, from generated sheets timed on twos in code.",
        status: "live",
        tint: "#853D06",
      },
      {
        slug: "miniature",
        title: "miniature",
        year: "2026",
        blurb:
          "a new york block drawn as one flat elevation, until the camera pulls out and it's a model on a desk. the water tower on the roof is a mug.",
        status: "live",
        tint: "#8F6D4C",
      },
    ],
  },
  {
    slug: "vfx-cgi",
    title: "vfx + cgi",
    capability: "vfx-cgi",
    capabilityLabel: "vfx + cgi",
    year: "2026",
    client: "selected",
    summary:
      "real-time worlds and 3d pipelines: a glowing bay in hand-written shaders, splat worlds joined by bubble portals, a gunfight street trained into a gaussian splat, a life-size whale in augmented reality, and runway world swaps.",
    tint: "var(--cinnamon)",
    hero: { main: "vfx", italic: "+ cgi" },
    pieces: [
      {
        slug: "bioluminescent-bay",
        title: "bioluminescent bay",
        year: "2026",
        blurb: "a night beach to walk in unity: footsteps light the plankton, waves ignite, rain and shooting stars pass over, and you can slip under the surface.",
        status: "live",
        tint: "#0b1220",
      },
      {
        slug: "portal-worlds",
        title: "portal worlds",
        year: "2026",
        blurb: "three gaussian-splat worlds joined by bubble portals: walk a castle hall, step through a sparkling bubble into a forest, then on into the hall at night.",
        status: "live",
        tint: "#e9dcc3",
      },
      {
        slug: "neural-set-capture",
        title: "neural set capture",
        year: "2026",
        blurb: "the gunfight's main street rebuilt from film frames with Hunyuan 3D, assembled in Blender, and trained into a gaussian splat you can orbit.",
        status: "live",
        tint: "#291B13",
      },
      {
        slug: "humpback-ar",
        title: "humpback in ar",
        year: "2026",
        blurb:
          "a 15-metre humpback that swims circles around you in augmented reality. modelled with Hunyuan 3D, then rigged and animated in Blender.",
        status: "live",
        tint: "#2A7590",
      },
      {
        slug: "environment-swap",
        title: "environment swap",
        year: "2026",
        blurb:
          "one first-person driving plate relit into many worlds (neon city, alien desert, blue crystal forest, alpine snow), with the real dashboard preserved. a mask-free video-to-video environment swap via Runway Aleph 2.",
        status: "live",
        tint: "#19140F",
      },
    ],
  },
  {
    slug: "interactive-playable",
    title: "interactive + playable",
    capability: "interactive-playable",
    capabilityLabel: "interactive + playable",
    year: "2026",
    client: "hammer studios",
    summary:
      "live demos: a roguelite about touching grass, a 35mm projector to crank and take apart, a slop shooter, a stair landing set to block shots in, a sushi shooter and a car wash to run.",
    tint: "var(--cream-2)",
    hero: { main: "interactive", italic: "+ playable" },
    pieces: [
      {
        slug: "touch-grass",
        title: "touch grass",
        year: "2026",
        blurb: "a roguelite about looking up from your phone: dodge notifications across five parks in one day and touch the grass.",
        status: "live",
        tint: "#2E5E3E",
      },
      {
        slug: "35mm-projector",
        title: "35mm projector",
        year: "2026",
        blurb: "a working 35mm projector drawn in code: crank it, click a part to watch it work, take it apart.",
        status: "live",
        tint: "#F2F0E5",
      },
      {
        slug: "slopocalypse",
        title: "slopocalypse",
        year: "2026",
        blurb: "a 1993-style shooter where the demons are ai slop, across twelve maps of a broken internet.",
        status: "live",
        tint: "#2B1A12",
      },
      {
        slug: "set-blocking",
        title: "set blocking",
        year: "2026",
        blurb: "a stair landing built in Blender from one reference still and baked in Cycles, opened as a set you can block shots in: real lenses, real focus.",
        status: "live",
        tint: "#3A4A3C",
      },
      {
        slug: "sushi-scramble",
        title: "sushi scramble",
        year: "2026",
        blurb: "a third-person shooter in a sushi bar: an armoured salmon nigiri holds the belt against chopstick drones and the diner's hand.",
        status: "live",
        tint: "#200F0A",
      },
      {
        slug: "car-wash",
        title: "car wash",
        year: "2026",
        blurb: "a tunnel car wash drawn in code: pay at the kiosk, then ride the conveyor through foam, brushes, rinse and blowers.",
        status: "live",
        tint: "#CFE9F0",
      },
    ],
  },
  {
    slug: "motion-graphics",
    title: "motion graphics",
    capability: "motion-graphics",
    capabilityLabel: "motion graphics",
    year: "2026",
    client: "various",
    summary:
      "motion design written in code with remotion, hyperframes and three.js. every render comes out identical and ready for broadcast.",
    tint: "var(--bloodlust)",
    hero: { main: "motion", italic: "graphics" },
    pieces: [
      {
        slug: "sting-machine",
        title: "sting machine",
        year: "2026",
        blurb: "type a brand, pick one of six styles and a six-second logo sting plays in your browser, with its sound.",
        status: "live",
        tint: "#F7EFDF",
      },
      {
        slug: "chrome-hammer",
        title: "chrome hammer",
        year: "2026",
        blurb: "a six-second loop: a chrome drop splits, rains into the hammer wordmark, then melts back into one drop. three.js, drawn and scored in code.",
        status: "live",
        tint: "#E9E9EA",
      },
      {
        slug: "internet-capital-markets",
        title: "icm teaser",
        year: "2026",
        blurb: "teaser for the ICM film. title treatment and lower-thirds package built with ai-assisted motion design.",
        status: "live",
        tint: "#040E12",
      },
      {
        slug: "reel",
        title: "motion graphics reel",
        year: "2026",
        blurb: "one continuous shot where 24 motion moves set each other off, ending in a three.js rube goldberg machine. made in code with hyperframes.",
        status: "live",
        tint: "#DAD1EE",
      },
      {
        slug: "spring-health",
        title: "Spring Health",
        year: "2026",
        client: "Spring Health",
        blurb: "a 51-second HyperFrames showcase translating Spring Health's brand system, product UI, and care-system story into motion.",
        status: "live",
        tint: "#01382E",
      },
      {
        slug: "spotify-titles",
        title: "spotify titles",
        year: "2026",
        blurb:
          "a kinetic title sequence for Spotify: 'music for everyone' and 'listening is everything' set in motion. one text-to-video pass via MiniMax H3, native sound.",
        status: "live",
        tint: "#121212",
      },
    ],
  },
  {
    slug: "brand-systems",
    title: "brand systems",
    capability: "brand-systems",
    capabilityLabel: "brand systems",
    year: "2026",
    client: "selected",
    summary:
      "brand identities built with ai in the loop: token systems, wordmarks, voice rules, motion language, and live product surfaces.",
    tint: "var(--cream-1)",
    hero: { main: "brand", italic: "systems" },
    pieces: [
      {
        slug: "hammer",
        title: "hammer",
        year: "2026",
        client: "self",
        blurb: "studio identity for this portfolio: protected wordmark, dot rules, palette, type, motion, and site tokens.",
        status: "live",
        tint: "var(--cream-1)",
      },
      {
        slug: "kira",
        title: "kira",
        year: "2026",
        client: "hammer studios",
        blurb:
          "agent identity, character bible, runtime guardrails, and website system for an autonomous ai crypto character.",
        status: "live",
        tint: "#F7F3EC",
      },
      {
        slug: "agentify",
        title: "agentify",
        year: "2026",
        client: "agentify",
        blurb: "agent-payment readiness identity: Ledger Gate mark, rail wordmark, Nocturne Ledger palette, protocol surfaces, and agent-readable proof.",
        status: "live",
        tint: "#14132A",
      },
    ],
    brandGuides: [
      {
        slug: "hammer",
        title: "hammer",
        status: "canonical studio guide",
        source: "brand guide, visual reference, site tokens, motion reel wordmark",
        description:
          "Hammer is the studio identity for this portfolio. It is built around a lowercase Outfit Black wordmark and a cinnamon period, with Geist body copy, Instrument Serif italic accents, and motion tokens shared by the site and reel.",
        evidence: [
          "canonical wordmark construction, optical letter gaps, and protected dot rules",
          "warm cream surface system with vinaceous cinnamon and polished bloodlust accents",
          "motion primitives, easing tokens, and portfolio UI rules compiled into the site",
        ],
        swatches: [
          { label: "cream", value: "#FAEEE9" },
          { label: "ink", value: "#1F0707" },
          { label: "cinnamon", value: "#F28E86" },
          { label: "bloodlust", value: "#5A201D" },
        ],
        guideUrl: "/work/brand-guides/hammer/index.html",
        guideLabel: "full Hammer brand guide",
      },
      {
        slug: "kira",
        title: "kira",
        status: "agent system + bible + website",
        source: "14-part brand bible, agent runtime guardrails, onlykira site",
        description:
          "Kira is an autonomous AI character with a full agent system behind the look. The bible defines canon, voice, visual anchors, content recipes, governance, runtime guardrails, and the website that uses those rules.",
        evidence: [
          "fourteen-section brand bible with editable markdown source and compiled HTML",
          "agent voice, reply, media, and disclosure rules shape public behavior",
          "onlykira site imports tokens and runs shipped copy through voice-lint rules",
          "visual pipeline locks character anchors, lenses, lighting, color grades, and caption recipes",
        ],
        swatches: [
          { label: "paper", value: "#F7F3EC" },
          { label: "ink", value: "#0F0F0F" },
          { label: "copper", value: "#B4673A" },
          { label: "signal", value: "#FF6D1F" },
        ],
        guideUrl: "/work/brand-guides/kira/index.html",
        guideLabel: "full Kira brand bible",
      },
      {
        slug: "agentify",
        title: "agentify",
        status: "locked brand guide",
        source: "Nocturne Ledger v2 guide, brand bible route, live marketing site",
        description:
          "Agentify is the identity for agent-payment readiness. The look is dark and protocol-like, built around the Ledger Gate mark, an italic rail wordmark, moon-ash copy, and violet and ion signal colors. The site ships files agents can read, as public proof.",
        evidence: [
          "Ledger Gate mark uses two posts, a top crossbar, a ledger cut, and a center node",
          "the Rail Underline wordmark turns the agent-on-a-rail motif into typography",
          "the marketing site ships agent-readable files, well-known manifests, and an MCP endpoint as brand proof",
        ],
        swatches: [
          { label: "eclipse", value: "#0C0D16" },
          { label: "moon ash", value: "#E8DFD0" },
          { label: "aurora", value: "#8B6CFF" },
          { label: "dim gold", value: "#C7A66A" },
        ],
        guideUrl: "https://agentify.nexus/brand-bible",
        guideLabel: "canonical Agentify brand bible",
      },
    ],
  },
  {
    slug: "websites",
    title: "websites",
    capability: "websites",
    capabilityLabel: "websites",
    year: "2026",
    client: "selected",
    summary:
      "ai-native websites: design, build, and ship. live public work includes agentify.nexus, onlykira.ai, and coefficient.mythx.art.",
    tint: "var(--cream-1)",
    hero: { main: "", italic: "websites" },
    pieces: [
      {
        slug: "hammer",
        title: "hammer",
        year: "2026",
        client: "self",
        blurb: "this site: a portfolio built brand-first, with gallery routes, detail pages, motion, and docs agents can read.",
        status: "live",
        tint: "var(--cream-1)",
      },
      {
        slug: "kira",
        title: "kira",
        year: "2026",
        client: "hammer studios",
        blurb:
          "onlykira.ai: public microsite for the autonomous Kira agent character, built with AI and the Kira brand bible.",
        status: "live",
        tint: "#0F0F0F",
      },
      {
        slug: "agentify",
        title: "agentify",
        year: "2026",
        client: "agentify",
        blurb: "agentify.nexus: public agent-payment readiness site with cinematic shaders, proof surfaces, services, audit path, and agent-readable infrastructure.",
        status: "live",
        tint: "#14132A",
      },
      {
        slug: "coefficient",
        title: "coefficient",
        year: "2026",
        client: "mythx",
        blurb: "coefficient.mythx.art: solana stake-pool health dashboard: nakamoto coefficient tracking, pool scorecards, and validator reach, indexed daily.",
        status: "live",
        tint: "#1B1B1E",
      },
    ],
  },
  {
    slug: "pipelines-tools",
    title: "pipelines + tools",
    capability: "pipelines-tools",
    capabilityLabel: "pipelines + tools",
    year: "2026",
    client: "hammer studios",
    summary:
      "the tools under the work: pipeline maps, reusable creative skills and measured qc.",
    tint: "var(--cream-1)",
    hero: { main: "pipelines", italic: "+ tools" },
    pieces: [
      {
        slug: "pipeline-visualizer",
        title: "pipeline visualizer",
        year: "2026",
        blurb: "an interactive map of six production pipelines, step by step.",
        status: "live",
        tint: "#1B1D22",
      },
      {
        slug: "creative-skills",
        title: "creative skills",
        year: "2026",
        blurb: "the skills behind every job: startup checks, end-of-session sweeps, color theory, composition, shot coverage and video qc.",
        status: "live",
        tint: "#22252B",
      },
      {
        slug: "qc-by-measurement",
        title: "qc by measurement",
        year: "2026",
        blurb: "finished work checked by numbers, not by eye: frame-numbered contact sheets, a cut detector, a composition overlay, and a splat audit.",
        status: "live",
        tint: "#28211C",
      },
    ],
  }
];

export function findCase(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}

export function findPiece(categorySlug: string, pieceSlug: string): Piece | undefined {
  return findCase(categorySlug)?.pieces.find((p) => p.slug === pieceSlug);
}

const DETAIL_READY_KEYS = new Set([
  "brand-systems/hammer",
  "brand-systems/kira",
  "brand-systems/agentify",
  "motion-graphics/sting-machine",
  "motion-graphics/chrome-hammer",
  "motion-graphics/reel",
  "motion-graphics/internet-capital-markets",
  "motion-graphics/spring-health",
  "motion-graphics/spotify-titles",
  "vfx-cgi/bioluminescent-bay",
  "vfx-cgi/portal-worlds",
  "vfx-cgi/environment-swap",
  "vfx-cgi/neural-set-capture",
  "vfx-cgi/humpback-ar",
  "pipelines-tools/pipeline-visualizer",
  "pipelines-tools/creative-skills",
  "pipelines-tools/qc-by-measurement",
  "interactive-playable/sushi-scramble",
  "interactive-playable/touch-grass",
  "interactive-playable/35mm-projector",
  "interactive-playable/slopocalypse",
  "interactive-playable/car-wash",
  "interactive-playable/set-blocking",
  "film-animation/equinox",
  "film-animation/the-gunfight",
  "film-animation/code-animation",
  "film-animation/stop-motion",
  "film-animation/miniature",
  "websites/hammer",
  "websites/kira",
  "websites/agentify",
  "websites/coefficient",
]);

export function pieceDetailKey(categorySlug: string, pieceSlug: string): string {
  return `${categorySlug}/${pieceSlug}`;
}

export function hasPieceDetail(categorySlug: string, pieceSlug: string): boolean {
  return DETAIL_READY_KEYS.has(pieceDetailKey(categorySlug, pieceSlug));
}

export function getReadyPieceParams(): { slug: string; piece: string }[] {
  return CASE_STUDIES.flatMap((category) =>
    category.pieces
      .filter((piece) => hasPieceDetail(category.slug, piece.slug))
      .map((piece) => ({ slug: category.slug, piece: piece.slug })),
  );
}

export function statusLabel(s: PieceStatus): string {
  if (s === "live") return "live";
  if (s === "in-production") return "in production";
  return "coming soon";
}
