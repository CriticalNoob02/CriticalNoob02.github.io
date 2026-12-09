export type Lang = "pt" | "en";

/** Text in both languages. The parity test walks every field of this shape. */
export type T = Record<Lang, string>;

/** An image; `video` (optional) is a silent loop played in its place, with the image as poster. */
export type Shot = { src: string; alt: T; pixel?: boolean; video?: string };

export type Stat = { value: string; label: T };

export type Link = { label: T; href: string };

/** Public demo account(s) of a live project, shown with the credentials in the open. */
export type Demo = {
  href: string;
  note: T;
  logins: { label: T; email: string; password: string }[];
};

/** Each project paints its section with its own colours and type (see styles.css). */
export type ThemeId =
  | "radar"
  | "brio"
  | "forja"
  | "prosaude"
  | "basal"
  | "habitta"
  | "educaralho"
  | "cidadao"
  | "his"
  | "idle"
  | "gg77"
  | "tribos"
  | "dawnkeep"
  | "corre"
  | "arena"
  | "mesa"
  | "royale"
  | "carrossel"
  | "briosocial"
  | "educasocial"
  | "cidadaosocial"
  | "tutoriais";

export type Logo = {
  /** Symbol or full logo image; omitted when the mark is drawn in CSS (Forja). */
  src?: string;
  /** True when the image already contains the name, so the wordmark is hidden. */
  full?: boolean;
  pixel?: boolean;
  /** Small line under the name, as the brand itself writes it. */
  sub?: string;
};

export type Group = "work" | "marketing" | "games";

export type Layout = "wide" | "split" | "split-reverse";

/** One project: one full section of the page, in the project's own identity. */
export type Project = {
  id: ThemeId;
  group: Group;
  name: string;
  logo: Logo;
  layout: Layout;
  /** Who it was for, in one short line. */
  role: T;
  /** Section headline, at most about ten words. */
  headline: T;
  summary: T;
  feats: T[];
  stack: string[];
  stats: Stat[];
  shots: Shot[];
  /** Social-media carousel, swiped sideways in place of the shots. */
  slides?: Shot[];
  /** Optional phone screenshot laid over the shots. */
  phone?: Shot;
  links: Link[];
  demo?: Demo;
  /** How the project is built, shown as a layered map under the section. */
  arch?: Architecture;
};

/** One box of the architecture map. */
export type ArchNode = {
  /** Unique inside the map; used by `to`. */
  id: string;
  name: string;
  /** Framework or tool, short. */
  tech: string;
  /** What it does, one sentence. */
  note: T;
  /** Ids of the nodes it calls, writes to or feeds. Drawn when the node is active. */
  to?: string[];
};

export type ArchLayer = { label: T; nodes: ArchNode[] };

export type Architecture = {
  /** One or two sentences on the overall shape. */
  summary: T;
  layers: ArchLayer[];
  /** Node shown active when the map opens. */
  start: string;
  facts: Stat[];
};
