import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, BookOpen, Utensils } from "lucide-react";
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
    title: "The Golden King's Promise: The Story Behind the Onam Feast",
    image: "https://i.postimg.cc/0564g0S7/nandu-menon-h-GHldb-Cg-YDA-unsplash.jpg",
    excerpt: "The Onam Sadya is more than a meal; it's a culinary spectacle honoring a mythical king's promise. We explore the 26+ dishes that make up this incredible feast."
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
        slug: "avial",
        title: "Avial Recipe",
        image: "https://i.postimg.cc/MpJpjw6X/Aviyal.webp",
        type: "Recipe",
        link: "/recipes/avial",
        hint: "vegetable stew"
    },
    {
        slug: "payasam",
        title: "Payasam Recipe",
        image: "https://i.postimg.cc/59n9d7My/payasam.jpg",
        type: "Recipe",
        link: "/recipes/payasam",
        hint: "rice pudding"
    }
];

export default function OnamSadyaBlogPage() {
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
                                    data-ai-hint="onam feast"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Food & Ritual</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Sacred Recipes</Badge>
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
                                The Onam Sadya is more than just a meal; it's a grand, multi-course vegetarian feast that is the heart and soul of Kerala.
                            </p>
                            <p>Served on a fresh banana leaf, this culinary masterpiece features a spectacular array of over 26 different dishes, each with its unique flavor and texture. The Sadya is a testament to the rich agricultural bounty of Kerala and a beautiful expression of community and togetherness.</p>

                            <h2 className="font-headline text-3xl font-bold text-white mt-12 mb-6">The Art of the Sadya</h2>
                            <p>The feast is served on a 'thonnila' (banana leaf), which is laid with its tapered end to the left. There is a specific order and location for each dish on the leaf, a system designed to ensure a perfect balance of flavors. The meal traditionally balances all six tastes—sweet, sour, salty, pungent, bitter, and astringent.</p>
                            
                            <h3 className="font-headline text-2xl font-bold text-white mt-12 mb-6">Key Dishes of the Sadya</h3>
                            <ul className="space-y-4 list-none p-0">
                                <li className="bg-white/5 p-6 rounded-2xl border border-white/10"><strong>Parippu:</strong> A simple, comforting curry made from lentils, topped with a generous spoonful of ghee.</li>
                                <li className="bg-white/5 p-6 rounded-2xl border border-white/10"><strong>Sambar:</strong> A flavorful and tangy stew made with lentils, tamarind, and a variety of vegetables.</li>
                                <li className="bg-white/5 p-6 rounded-2xl border border-white/10"><strong>Avial:</strong> A thick, creamy mixture of various seasonal vegetables cooked in a coconut and yogurt gravy.</li>
                                <li className="bg-white/5 p-6 rounded-2xl border border-white/10"><strong>Payasam:</strong> The grand finale. A delicious milk-based pudding served in multiple varieties.</li>
                            </ul>
                            
                             <blockquote className="bg-white/5 border-white/10 p-8 rounded-2xl italic font-serif text-white/90">
                                <p>To eat a Sadya is to experience the very essence of Kerala's culture on a single banana leaf.</p>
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
