import { MetadataRoute } from 'next';
import { blogPosts } from '@/lib/blog-data';
import { EDITORIAL_REGISTRY } from '@/lib/festival-data';

/**
 * @fileOverview Authoritative Sitemap Generator
 * Includes all static landing pages, blog posts, and festival guides.
 * Ensures Google can index the entire 100+ page cultural library.
 */
export default function sitemap(): MetadataRoute.Sitemap {
    const siteUrl = "https://www.utsavs.com";

    // 1. Core Landing Pages
    const staticRoutes: MetadataRoute.Sitemap = [
        { url: siteUrl, lastModified: new Date(), changeFrequency: 'daily', priority: 1.0 },
        { url: `${siteUrl}/built-for`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
        { url: `${siteUrl}/api`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
        { url: `${siteUrl}/date-intelligence`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
        { url: `${siteUrl}/international-insurance`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
        { url: `${siteUrl}/festivals`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.7 },
        { url: `${siteUrl}/international-festivals`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
        { url: `${siteUrl}/recipes`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.7 },
        { url: `${siteUrl}/blog`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.7 },
        { url: `${siteUrl}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
        { url: `${siteUrl}/pricing`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    ];

    // 2. Festival Guide Routes (Expanded to include all guides in the registry)
    const festivalRoutes: MetadataRoute.Sitemap = EDITORIAL_REGISTRY.map(f => ({
        url: `${siteUrl}/festivals/${f.slug}`,
        lastModified: new Date(f.last_reviewed_at),
        changeFrequency: 'weekly',
        priority: 0.8
    }));

    // 3. Blog Post Routes
    const blogRoutes: MetadataRoute.Sitemap = blogPosts.map(p => ({
        url: `${siteUrl}/blog/${p.slug}`,
        lastModified: new Date(p.date),
        changeFrequency: 'monthly',
        priority: 0.7
    }));

    // 4. Recipe Routes (Commonly used slugs extracted for SEO coverage)
    const recipeSlugs = [
        "modak", "puran-poli", "ladoo", "kaju-katli", "sheer-khurma", 
        "biryani", "haleem", "christmas-cake", "rum-cake", "kerala-roast-chicken",
        "avial", "sambar", "payasam", "shrikhand", "kothimbir-vadi", "pitha",
        "laru", "fish-curry", "khechudi", "dalma", "poda-pitha", "aloo-gobi",
        "sakkarai-pongal", "ven-pongal", "medu-vada", "tilgul", "khichdi",
        "sabudana-khichdi", "kuttu-ki-puri", "makhane-ki-kheer", "meethe-chawal",
        "khaja", "malpua", "pinni", "ghevar", "thekua", "rasia-kheer", "ras-malai"
    ];
    const recipeRoutes: MetadataRoute.Sitemap = recipeSlugs.map(slug => ({
        url: `${siteUrl}/recipes/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7
    }));

    return [...staticRoutes, ...festivalRoutes, ...blogRoutes, ...recipeRoutes];
}
