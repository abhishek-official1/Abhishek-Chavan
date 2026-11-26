function normalizeBasePath(basePath: string) {
  const cleaned = basePath.trim().replace(/^\/+|\/+$/g, "");
  return cleaned ? `/${cleaned}` : "";
}

export function withBasePath(path: string, basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? process.env.PAGES_BASE_PATH ?? "") {
  if (/^(?:[a-z]+:)?\/\//i.test(path) || path.startsWith("mailto:") || path.startsWith("#")) {
    return path;
  }
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${normalizeBasePath(basePath)}${normalizedPath}`;
}

export function getSiteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL ?? "https://abhishek-official1.github.io").replace(/\/+$/, "");
}

export function toAbsoluteUrl(path: string) {
  return new URL(path.replace(/^\/+/, ""), `${getSiteUrl()}/`).toString();
}
