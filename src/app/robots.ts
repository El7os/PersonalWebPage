import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';

// Generated once at build time, as out/robots.txt (required by output: 'export').
// Crawlers only read robots.txt at the root of a host, so this file takes effect on a custom domain
// or a user page, but not on a project page (<user>.github.io/PersonalWebPage/robots.txt is ignored).
// There, submit the sitemap in Google Search Console instead.
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: { userAgent: '*', allow: '/' },
        sitemap: absoluteUrl('/sitemap.xml'),
    };
}
