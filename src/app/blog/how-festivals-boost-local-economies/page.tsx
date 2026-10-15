import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, BookOpen } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ShareButtons } from "@/components/ShareButtons";
import type { Metadata } from 'next';
import { RelatedContent, RelatedItem } from "@/components/RelatedContent";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";

const post = { 
    title: "How an Ancient Goddess Creates a Billion-Dollar Economy Every Year", 
    image: "https://i.postimg.cc/qvXMVCv2/economics-of-festivals.avif",
    excerpt: "Explore how major festivals like Durga Puja and the Pushkar Camel Fair create a vibrant micro-economy, supporting artisans, local businesses, and sustaining traditional crafts."
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
};

const relatedContent: RelatedItem[] = [
    {
        slug: "durga-puja",
        title: "Durga Puja",
        image: "https://i.postimg.cc/nL3Jwd9d/East-India-festivals.webp",
        type: "Festival",
        link: "/festivals/durga-puja",
        hint: "durga idol"
    },
    {
        slug: "pushkar-camel-fair-an-unforgettable-experience",
        title: "Pushkar Camel Fair: More Than Just a Market",
        image: "https://i.postimg.cc/rmVJnj2w/Pushkar-Camel-Fair.avif",
        type: "Blog",
        link: "/blog/pushkar-camel-fair-an-unforgettable-experience",
        hint: "pushkar camel fair"
    },
    {
        slug: "celebrate-with-conscience-eco-friendly-festivals",
        title: "Love Festivals, Hate Waste? Your Ultimate Guide to a Green Celebration",
        image: "https://i.postimg.cc/XNyGGLXt/eco-friendly.jpg",
        type: "Blog",
        link: "/blog/celebrate-with-conscience-eco-friendly-festivals",
        hint: "eco-friendly decor"
    }
];

export default function FestivalEconomicsPage() {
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
                                    data-ai-hint="local market"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Deep Dive</Badge>
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Economics</Badge>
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

                    <div className="max-w-4xl mx-auto space-y-12">
                        <article className="prose prose-invert max-w-none text-[#9AA1C0] text-lg leading-relaxed font-medium">
                            <p className="text-2xl font-serif italic text-white/90 border-l-4 border-[#4FD1C5] pl-8 py-2">
                                Festivals in India are much more than just religious or cultural events; they are powerful engines of economic activity.
                            </p>
                            <p>For a few weeks or even months, these celebrations create a vibrant, temporary economy that supports millions of livelihoods, from rural artisans to urban service providers. This "festive economy" is a fascinating intersection of tradition, creativity, and commerce.</p>

                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">Durga Puja: The Creative Economy of Kolkata</h3>
                            <p>The <Link href="/festivals/durga-puja" className="text-[#4FD1C5] hover:underline">Durga Puja</Link> in West Bengal, particularly in Kolkata, is the most shining example of a festival-driven economy. The United Nations has even recognized it as an 'Intangible Cultural Heritage of Humanity.' The scale of the economic activity is staggering. Months before the festival, thousands of artisans in places like Kumartuli, the potters' quarter of Kolkata, begin crafting the magnificent clay idols of Goddess Durga.</p>
                            <p>Beyond the idols, the construction of the 'pandals' (temporary temples) involves a massive workforce of designers, artists, electricians, and laborers. Add to this the boom in the retail sector, the food and beverage industry, and tourism, and you have a festival that essentially underpins the state's economy for a significant part of the year.</p>

                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">The Pushkar Camel Fair: A Rural Trade Hub</h3>
                            <p>The <Link href="/blog/pushkar-camel-fair-an-unforgettable-experience" className="text-[#4FD1C5] hover:underline">Pushkar Camel Fair</Link> in Rajasthan is another great example. At its core, it is a massive livestock market, one of the largest in the world. Thousands of camel and cattle traders from across the region converge for a few days of intense trading, which is a crucial part of the rural economy.</p>
                            <p>Furthermore, the fair is a massive market for local artisans selling handicrafts, textiles, and jewelry, providing them with a vital platform to sell their goods directly to a global audience.</p>

                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">Ganesh Chaturthi: From Idols to Sweets</h3>
                            <p>Similar to Durga Puja, <Link href="/festivals/ganesh-chaturthi" className="text-[#4FD1C5] hover:underline">Ganesh Chaturthi</Link> in Maharashtra drives a huge demand for idol makers. But the economic impact goes further. There's a massive market for puja items—flowers, incense, fruits, and decorations. Sweet shops ('mithaiwalas') do brisk business, with 'modaks' being sold in huge quantities.</p>
                            
                            <blockquote className="bg-white/5 border-white/10 p-8 rounded-2xl italic font-serif text-white/90">
                                <p>These festivals are not just about preserving culture; they are about sustaining communities. By celebrating, we are also supporting a vast network of artisans and small businesses whose skills are an invaluable part of India's heritage.</p>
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
