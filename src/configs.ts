import { Locale } from "./i18n/routing";

export interface LocaleRecord {
  value: Locale;
  label: string;
}

export interface CategoryTheme {
  accent: string;
  accentSoft: string;
  surface: string;
  border: string;
  glow: string;
  text: string;
  muted: string;
  hero: string;
}

export const ADSENSE_CLIENT = "ca-pub-5694251034801452";

export const ADSENSE_SLOTS = {
  homeBanner: "2375992953",
  detailRecommend: "4217384783",
} as const;

export const LOCALE_OPTIONS: Array<LocaleRecord> = [
  {
    value: "en-US",
    label: "English",
  },
  {
    value: "ja-JP",
    label: "日本語",
  },
];

export const DEFAULT_CATEGORY_THEME: CategoryTheme = {
  accent: "#6F97AD",
  accentSoft: "rgba(111, 151, 173, 0.14)",
  surface: "linear-gradient(155deg, rgba(15, 29, 42, 0.98), rgba(25, 44, 62, 0.94))",
  border: "rgba(111, 151, 173, 0.26)",
  glow: "rgba(111, 151, 173, 0.18)",
  text: "#182635",
  muted: "rgba(24, 38, 53, 0.72)",
  hero: "linear-gradient(145deg, rgba(248, 243, 233, 0.98), rgba(239, 231, 216, 0.96) 52%, rgba(223, 235, 239, 0.98))",
};

export const CATEGORY_THEME_MAP: Record<string, CategoryTheme> = {
  action: {
    accent: "#6D9AAE",
    accentSoft: "rgba(109, 154, 174, 0.15)",
    surface: "linear-gradient(155deg, rgba(12, 28, 40, 0.98), rgba(22, 44, 62, 0.94))",
    border: "rgba(109, 154, 174, 0.28)",
    glow: "rgba(109, 154, 174, 0.18)",
    text: "#182635",
    muted: "rgba(24, 38, 53, 0.72)",
    hero: "linear-gradient(145deg, rgba(247, 242, 233, 0.98), rgba(235, 231, 220, 0.96) 50%, rgba(216, 234, 240, 0.98))",
  },
  adventure: {
    accent: "#87986D",
    accentSoft: "rgba(135, 152, 109, 0.16)",
    surface: "linear-gradient(155deg, rgba(18, 30, 29, 0.98), rgba(32, 49, 43, 0.94))",
    border: "rgba(135, 152, 109, 0.28)",
    glow: "rgba(135, 152, 109, 0.17)",
    text: "#223126",
    muted: "rgba(34, 49, 38, 0.72)",
    hero: "linear-gradient(145deg, rgba(248, 243, 233, 0.98), rgba(238, 233, 220, 0.96) 52%, rgba(227, 236, 221, 0.98))",
  },
  boys: {
    accent: "#C28A58",
    accentSoft: "rgba(194, 138, 88, 0.14)",
    surface: "linear-gradient(155deg, rgba(28, 24, 23, 0.98), rgba(53, 40, 35, 0.94))",
    border: "rgba(194, 138, 88, 0.26)",
    glow: "rgba(194, 138, 88, 0.16)",
    text: "#352117",
    muted: "rgba(53, 33, 23, 0.72)",
    hero: "linear-gradient(145deg, rgba(248, 243, 233, 0.98), rgba(241, 228, 213, 0.96) 52%, rgba(241, 232, 224, 0.98))",
  },
  shooting: {
    accent: "#B86454",
    accentSoft: "rgba(184, 100, 84, 0.14)",
    surface: "linear-gradient(155deg, rgba(30, 21, 22, 0.98), rgba(54, 33, 35, 0.94))",
    border: "rgba(184, 100, 84, 0.26)",
    glow: "rgba(184, 100, 84, 0.16)",
    text: "#3A211D",
    muted: "rgba(58, 33, 29, 0.72)",
    hero: "linear-gradient(145deg, rgba(248, 243, 233, 0.98), rgba(240, 229, 220, 0.96) 52%, rgba(239, 224, 220, 0.98))",
  },
  stickman: {
    accent: "#7E7AA8",
    accentSoft: "rgba(126, 122, 168, 0.14)",
    surface: "linear-gradient(155deg, rgba(20, 21, 38, 0.98), rgba(35, 37, 60, 0.94))",
    border: "rgba(126, 122, 168, 0.26)",
    glow: "rgba(126, 122, 168, 0.16)",
    text: "#27263D",
    muted: "rgba(39, 38, 61, 0.72)",
    hero: "linear-gradient(145deg, rgba(248, 243, 233, 0.98), rgba(235, 230, 221, 0.96) 52%, rgba(230, 227, 239, 0.98))",
  },
};

export const getCategoryTheme = (alias?: string | null): CategoryTheme => {
  if (!alias) {
    return DEFAULT_CATEGORY_THEME;
  }

  return CATEGORY_THEME_MAP[alias] ?? DEFAULT_CATEGORY_THEME;
};
