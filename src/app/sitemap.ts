import type { MetadataRoute } from 'next';
import { posts } from '@/lib/posts';
import { absoluteUrl } from '@/lib/site';

// Generated once at build time, as out/sitemap.xml (required by output: 'export').
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: absoluteUrl('/'), changeFrequency: 'monthly', priority: 1 },
        { url: absoluteUrl('/blog/'), changeFrequency: 'weekly', priority: 0.8 },
        { url: absoluteUrl('/about/'), changeFrequency: 'yearly', priority: 0.5 },
        ...posts.map((post) => ({
            url: absoluteUrl(`/blog/${post.slug}/`),
            // Parsed as UTC so the date doesn't shift with the build machine's timezone.
            lastModified: new Date(`${post.date} UTC`).toISOString().slice(0, 10),
            changeFrequency: 'yearly' as const,
            priority: 0.7,
        })),
    ];
}
