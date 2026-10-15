import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Sparkles, BookOpen } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ShareButtons } from "@/components/ShareButtons";
import type { Metadata } from 'next';
import { RelatedContent, RelatedItem } from "@/components/RelatedContent";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/product-data";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";

const post = { 
    title: "A 5-Minute Guide to Setting Up a Home Puja (for Absolute Beginners)", 
    image: "https://i.postimg.cc/8PYnpyjS/home-puja.webp",
    excerpt: "New to Hindu rituals? This simple guide walks you through creating a sacred space at home, basic offerings, and daily worship. No prior knowledge needed."
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
};

const relatedContent: RelatedItem[] = [
    {
        slug: "diwali",
        title: "Diwali Festival Guide",
        image: "https://i.postimg.cc/SjF8HhM1/Diwali2.jpg",
        type: "Festival",
        link: "/festivals/diwali",
        hint: "diwali celebration"
    },
    {
        slug: "significance-of-diyas-in-diwali",
        title: "The Deep Symbolism of the Diwali Diya",
        image: "https://i.postimg.cc/brM9vjDZ/Diya-diwali.webp",
        type: "Blog",
        link: "/blog/significance-of-diyas-in-diwali",
        hint: "diwali lamps"
    }
];

export default function HomePujaBlogPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <main className="container mx-auto px-6 py-12 md:py-24">
                <div className="max-w-6xl mx-auto space-y-12">
                    <div className="mb-8">
                        <Link href="/blog">
                            <Button variant="ghost" className="text-[#9AA1C0] hover:text-white uppercase font-bold text-[10px] tracking-widest p-0">
                                <ArrowLeft className="mr-2 h-3 w-3" /> Back to Journal
                            </Button>
                        </Link>
                    </div>

                    <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none animate-in fade-in duration-700">
                        <div className="flex flex-col lg:flex-row items-stretch">
                            <div className="lg:w-[45%] relative min-h-[400px]">
                                <Image 
                                    src={post.image} 
                                    fill 
                                    className="object-cover" 
                                    alt={post.title}
                                    data-ai-hint="home altar"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">How-To Guide</Badge>
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Traditions</Badge>
                                    </div>
                                    <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter text-white leading-none">{post.title}</h1>
                                    <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium">
                                        {post.excerpt}
                                    </p>
                                </div>
                                <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <BookOpen className="w-4 h-4 text-[#E8A33D]" />
                                        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#6E7495]">Written by Team Utsavs</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <div className="max-w-4xl mx-auto space-y-12 text-left">
                        <article className="prose prose-invert max-w-none text-[#9AA1C0] text-lg leading-relaxed font-medium">
                            <p>Daily puja (worship) is a cornerstone of spiritual life. It's a quiet time to connect with the divine and express gratitude. Setting up a home altar can seem daunting, but the most important ingredient is your devotion ('bhakti').</p>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">1. Choosing the Sacred Space</h3>
                            <p>Ideally, this should be a quiet, clean corner of your home. The northeast corner is traditionally considered the most auspicious direction. Create a dedicated area for spiritual focus.</p>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">2. Essential Puja Items</h3>
                            <ul>
                                <li><strong>A Diya (Lamp):</strong> Symbolizes the presence of the divine light.</li>
                                <li><strong>Incense:</strong> Believed to purify the atmosphere.</li>
                                <li><strong>Water:</strong> Symbolizing the life-giving essence of nature.</li>
                            </ul>

                            <div className="not-prose my-16 bg-white/5 border border-white/10 rounded-[32px] p-10">
                                <h3 className="font-headline text-2xl font-bold mb-8 text-center text-white">Puja Essentials</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                                    <ProductCard product={products.handicraftsParadiseChowki} />
                                    <ProductCard product={products.signamioDhoopStand} />
                                    <ProductCard product={products.swahaCowGheeDiya} />
                                </div>
                            </div>

                            <blockquote className="bg-white/5 border-white/10 p-8 rounded-2xl italic font-serif text-white/90 my-12">
                                <p>The essence of puja is not in the grandeur of the ritual, but in the sincerity of the heart. A simple flower offered with love is more valuable than a grand feast.</p>
                            </blockquote>
                        </article>

                        <div className="pt-12 border-t border-white/5">
                            <ShareButtons title={post.title} />
                            <RelatedContent items={relatedContent} />
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
