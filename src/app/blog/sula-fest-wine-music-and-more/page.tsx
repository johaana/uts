import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, BookOpen, Music } from "lucide-react";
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
    title: "Sula Fest: A Guide to India's Premier Vineyard Music Festival", 
    image: "https://i.postimg.cc/Gpm0Ykgv/sula-fest-1.jpg",
    excerpt: "Discover Sula Fest, a unique blend of live music, gourmet food, and fine wine in the picturesque vineyards of Nashik."
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
};

const relatedContent: RelatedItem[] = [
    {
        slug: "goa-carnival",
        title: "Goa Carnival",
        image: "https://i.postimg.cc/4xZYzGsQ/Goa-Carnival.jpg",
        type: "Festival",
        link: "/festivals/goa-carnival",
        hint: "carnival parade float"
    },
    {
        slug: "oktoberfest",
        title: "Oktoberfest",
        image: "https://i.postimg.cc/g0q0PLJz/Oktoberfest-Munich.jpg",
        type: "Festival",
        link: "/festivals/oktoberfest",
        hint: "beer festival"
    }
];

export default function SulaFestBlogPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <main className="container mx-auto px-6 py-12 md:py-24 text-left">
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
                                    data-ai-hint="sula vineyards"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Travel Ideas</Badge>
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Modern Culture</Badge>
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
                            <p>Sula Fest is one of India's coolest modern festivals, offering a unique blend of music, wine, and fashion. Held at the scenic Sula Vineyards near Nashik, it has become a must-visit event for those looking to unwind in style.</p>

                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">A Multi-Sensory Experience</h3>
                            <div className="p-8 bg-white/5 border border-white/10 rounded-[32px] my-12 grid grid-cols-1 sm:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <Music className="w-6 h-6 text-[#4FD1C5]" />
                                    <h4 className="font-bold text-white">Live Music</h4>
                                    <p className="text-sm">An impressive lineup of artists across rock, folk, blues, and electronic genres.</p>
                                </div>
                                <div className="space-y-3">
                                    <Badge variant="secondary" className="bg-[#E8A33D]/10 text-[#E8A33D] uppercase text-[9px]">Gourmet</Badge>
                                    <h4 className="font-bold text-white">Wine & Food</h4>
                                    <p className="text-sm">Indulge in grape stomping and taste a wide variety of award-winning local wines.</p>
                                </div>
                            </div>

                            <p>Since its inception, Sula Fest has evolved from a small gathering into a multi-genre music festival that attracts top Indian and international artists, offering a relaxed and sophisticated atmosphere amidst the rolling vineyards.</p>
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
