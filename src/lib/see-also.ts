const CITY_SUFFIX = /-(casablanca|rabat|marrakech|mohammedia|bouskoura|tamaris|zenata)$/;

type SeeAlsoLink = { href: string; label: string };

function cityOf(href: string): string | null {
  return href.match(CITY_SUFFIX)?.[1] ?? null;
}

/**
 * Compact "Voir aussi" list: at most 3 links, and never a long run of city pages.
 * On a city page, other cities are dropped. On a hub, at most one city page is kept.
 */
export function compactSeeAlso<T extends SeeAlsoLink>(links: readonly T[], currentPath: string): T[] {
  const currentCity = cityOf(currentPath);
  const picked: T[] = [];
  let hubCityKept = false;

  for (const link of links) {
    if (link.href === currentPath) continue;
    const linkCity = cityOf(link.href);
    if (linkCity) {
      if (currentCity) {
        if (linkCity !== currentCity) continue;
      } else if (hubCityKept) {
        continue;
      } else {
        hubCityKept = true;
      }
    }
    picked.push(link);
    if (picked.length === 3) break;
  }

  return picked;
}
