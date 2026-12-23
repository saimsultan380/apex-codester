const configuredOrigin = new URL(process.env.SITE_URL || "https://apexcodester.com");

configuredOrigin.protocol = "https:";
configuredOrigin.hostname = configuredOrigin.hostname.replace(/^www\./i, "");
configuredOrigin.port = "";

export const siteOrigin = configuredOrigin.origin;
export const deploymentNoindex =
  process.env.NODE_ENV !== "production" ||
  (Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== "production") ||
  process.env.SITE_NOINDEX === "1";

export function canonicalUrl(path: string) {
  const url = new URL(path, siteOrigin);
  url.search = "";
  url.hash = "";
  url.pathname = url.pathname.replace(/\/+$/, "") + "/";
  return url.href;
}
