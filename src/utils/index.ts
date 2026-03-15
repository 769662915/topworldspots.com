import { Locale, getPathname } from "@/i18n/routing";
import { GameCardRecord } from "@/services/data";

const GAME_DESCRIPTION_NOISE =
  /\s*(?:Website Developer|Web Dev|Developed|ウェブサイト開発者|ウェブ開発)(?:\s*(?:&lt;a\b[\s\S]*?&lt;\/a&gt;|<a\b[\s\S]*?<\/a>|https?:\/\/\S+))?\s*/gi;

export const getNavigationHref = (
  pathname: string,
  channel?: string | null,
  otherSearchStr?: string
) => {
  let searchStr = "";

  if (otherSearchStr) {
    searchStr = `?${otherSearchStr}`;
  }

  if (channel) {
    if (searchStr) {
      searchStr = `${searchStr}&channel=${channel}`;
    } else {
      searchStr = `?channel=${channel}`;
    }
  }

  return `${pathname}${searchStr}`;
};

const normalizeLocalizedPath = (pathname: string) => {
  if (!pathname) {
    return "/";
  }

  return pathname.startsWith("/") ? pathname : `/${pathname}`;
};

const normalizeSearchString = (searchStr?: string) => {
  if (!searchStr) {
    return "";
  }

  return searchStr.startsWith("?") ? searchStr.slice(1) : searchStr;
};

export const getTargetHref = (
  locale: Locale,
  pathname: string,
  channel?: string | null,
  otherSearchStr?: string
) => {
  const localizedPath = normalizeLocalizedPath(getPathname({
    locale,
    href: {
      pathname,
    },
  }));
  const searchParams = new URLSearchParams(normalizeSearchString(otherSearchStr));

  if (channel) {
    searchParams.set("channel", channel);
  }

  const search = searchParams.toString();

  return search ? `${localizedPath}?${search}` : localizedPath;
};

export const getTargetHrefWithHash = (
  locale: Locale,
  pathname: string,
  hash: string,
  channel?: string | null,
  otherSearchStr?: string
) => {
  const normalizedHash = hash.startsWith("#") ? hash : `#${hash}`;
  return `${getTargetHref(locale, pathname, channel, otherSearchStr)}${normalizedHash}`;
};

export const randomGames = (len: number, total: number) => {
  const array = Array.from({ length: len }, (_, i) => i);

  return array.sort(() => 0.5 - Math.random()).slice(0, total);
};

export const splitGames = <T extends GameCardRecord>(games: T[]) => {
  const destGames = [];
  const queue = [...games];

  while (queue.length) {
    const sliceGames = queue.splice(0, 6);
    destGames.push(sliceGames);
  }

  return destGames;
};

export const sanitizeGameDescription = (description: string) => {
  return description.replace(GAME_DESCRIPTION_NOISE, " ").replace(/\s{2,}/g, " ").trim();
};
