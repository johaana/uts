import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, BookOpen, Trophy } from "lucide-react";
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
    title: "Thunder on the Backwaters: The Story of Kerala's Snake Boat Races", 
    image: "https://i.postimg.cc/wx4FCb2T/snake-boat-race.jpg",
    excerpt: "Dive deep into the history, cultural significance, and the electrifying thrill of Kerala's breathtaking Snake Boat Race Festival (Vallam Kali)."
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
};

const relatedContent: RelatedItem[] = [
    {
        slug: "onam",
        title: "Onam Festival Guide",
        image: "https://i.postimg.cc/0564g0S7/nandu-menon-h-GHldb-Cg-YDA-unsplash.jpg",
        type: "Festival",
        link: "/festivals/onam",
        hint: "onam feast"
    },
    {
        slug: "thrissur-pooram",
        title: "Thrissur Pooram",
        image: "https://i.postimg.cc/j28kQ9WT/thrissur-puram-festival-2.jpg",
        type: "Blog",
        link: "/blog/thrissur-pooram-keralas-grandest-festival",
        hint: "kerala temple festival"
    }
];

export default function SnakeBoatRaceBlogPage() {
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
                                    data-ai-hint="snake boat race"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Travel Ideas</Badge>
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Sport</Badge>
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
                            <p>Once a year, the serene backwaters of Kerala come alive in a burst of excitement, thunderous chants, and synchronized oar strokes—this is the Snake Boat Race Festival, locally known as Vallam Kali.</p>

                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">A Tradition Rooted in War</h3>
                            <p>The roots of the Snake Boat Race stretch back more than 400 years. Feudal kings used 'Chundan Vallams' as war canoes to defend their territories. Over time, these war vessels evolved into instruments of competition, carrying forward the same discipline and strategy needed in battle.</p>
                            
                            <div className="p-8 bg-white/5 border border-white/10 rounded-[32px] my-12 space-y-4">
                                <Trophy className="w-8 h-8 text-[#4FD1C5]" />
                                <h4 className="text-xl font-bold text-white">The "Olympics" of Kerala</h4>
                                <p className="text-sm">The Nehru Trophy Boat Race in Alappuzha is the most prestigious event, drawing hundreds of rowers and thousands of spectators from across the globe.</p>
                            </div>

                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">The Boat: An Engineering Marvel</h3>
                            <p>Each boat is about 100–120 feet long and resembles the hood of a cobra. Crafted from anjili wood by expert carpenters, a single boat can seat over 100 rowers. Ownership of a boat is a matter of immense village pride, and rituals are performed before every race to ensure victory.</p>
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
