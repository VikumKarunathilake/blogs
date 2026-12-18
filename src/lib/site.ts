declare const __SITE_BASE_URL__: string;

export function siteHref(path: string): string {
  const normalizedPath = path.replace(/^\/+/, "");
  return `${__SITE_BASE_URL__}${normalizedPath}`;
}

export function sitePath(pathname: string): string {
  const basePath = __SITE_BASE_URL__.replace(/\/$/, "");
  const path = pathname.startsWith(basePath)
    ? pathname.slice(basePath.length)
    : pathname;
  const normalizedPath = `/${path.replace(/^\/+|\/+$/g, "")}`;
  if (normalizedPath === "/" || /\.[a-z0-9]+$/i.test(normalizedPath)) {
    return normalizedPath;
  }
  return `${normalizedPath}/`;
}

export function displayDate(date: string): string {
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}
