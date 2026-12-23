export const siteConfig = {
  name: "EcoFuture",
  defaultUrl: "https://www.ecofuture.com.ua",
} as const;

export function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? siteConfig.defaultUrl;
}

export function isIndexingEnabled() {
  return process.env.SITE_INDEXING === "true";
}
