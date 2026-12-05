// Absolute URL of the published site, base path included, e.g. "https://<user>.github.io/PersonalWebPage".
// Set by the GitHub Pages workflow; falls back to the local dev server.
// Used where a full URL is required: the sitemap, robots.txt and metadataBase.
export const siteUrl = (process.env.PAGES_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '');

// Absolute URL of a page on the site. `path` starts with "/" and excludes the base path.
export function absoluteUrl(path: string): string {
    return `${siteUrl}${path}`;
}
