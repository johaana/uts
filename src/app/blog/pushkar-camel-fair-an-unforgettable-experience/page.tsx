import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, BookOpen, Globe } from "lucide-react";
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
    title: "Pushkar Camel Fair: More Than Just a Market", 
    image: "https://i.postimg.cc/rmVJnj2w/Pushkar-Camel-Fair.avif",
    excerpt: "Discover the world's largest camel fair in Pushkar, Rajasthan. A vibrant blend of livestock trading, cultural events, and spiritual experiences."
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
};

const relatedContent: RelatedItem[] = [
    {
        slug: "bikaner-camel-festival-a-royal-spectacle",
        title: "The Bikaner Camel Festival",
        image: "https://i.postimg.cc/cL5m84pX/bikaner-camel-festival.jpg",
        type: "Blog",
        link: "/blog/bikaner-camel-festival-a-royal-spectacle",
        hint: "bikaner camel festival"
    },
    {
        slug: "holi",
        title: "Holi Festival Guide",
        image: "https://i.postimg.cc/0276MjRN/Holi.jpg",
        type: "Festival",
        link: "/festivals/holi",
        hint: "holi celebration"
    },
    {
        slug: "teej",
        title: "Teej",
        image: "https://i.postimg.cc/kGQ9w7QS/north-india-festivals.webp",
        type: "Festival",
        link: "/festivals/teej",
        hint: "teej swings"
    }
];

export default function PushkarFairBlogPage() {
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
                                    data-ai-hint="pushkar camel fair"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Travel Ideas</Badge>
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Rajasthan Heritage</Badge>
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
                            <h2 className="font-headline text-3xl font-bold text-white mb-6">The World's Largest Camel Fair</h2>
                            <p>Hailed as the largest camel fair in the world, the Pushkar Fair is a spectacular event that transforms the small desert town of Pushkar in Rajasthan into a vibrant hub of commerce, culture, and spirituality. Held annually during the holy Kartik Purnima, the fair attracts thousands of traders and travelers from across the globe.</p>

                            <h2 className="font-headline text-3xl font-bold text-white mt-12 mb-6">A Fusion of Commerce and Culture</h2>
                            <p>While the primary purpose of the fair is the trading of livestock, it has evolved into a grand cultural extravaganza. The sand dunes come alive with a riot of colors, sounds, and activities that provide a fascinating glimpse into the life of rural Rajasthan.</p>

                            <h3 className="font-headline text-2xl font-bold text-white mt-12 mb-6">Unmissable Experiences:</h3>
                            <ul className="space-y-4 list-none p-0">
                                <li className="bg-white/5 p-6 rounded-2xl border border-white/10"><strong>Livestock Trading:</strong> The sight of thousands of beautifully decorated camels, horses, and cattle is the main attraction.</li>
                                <li className="bg-white/5 p-6 rounded-2xl border border-white/10"><strong>Cultural Competitions:</strong> The fair hosts unique contests, including the 'longest mustache' and bridal competitions.</li>
                                <li className="bg-white/5 p-6 rounded-2xl border border-white/10"><strong>Spiritual Dip:</strong> Many pilgrims also take a holy dip in the sacred Pushkar Lake, believed to wash away sins.</li>
                            </ul>
                            
                            <p className="mt-8">The Pushkar Camel Fair is an unforgettable experience, offering a unique blend of tradition, spirituality, and vibrant celebration. It's a must-visit for anyone looking to experience the authentic soul of Rajasthan.</p>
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
