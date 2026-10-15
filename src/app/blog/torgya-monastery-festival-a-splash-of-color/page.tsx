import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, BookOpen, Sparkles } from "lucide-react";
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
    title: "Torgya: The Otherworldly Masked Dances of Tawang Monastery", 
    image: "https://i.postimg.cc/Dzw5kHTF/torgya.jpg",
    excerpt: "Witness the stunning Torgya festival in Arunachal Pradesh, where monks perform sacred 'Chham' dances to chase away evil spirits."
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
};

const relatedContent: RelatedItem[] = [
    {
        slug: "losar-festival-the-tibetan-new-year",
        title: "Losar Festival",
        image: "https://i.postimg.cc/9QtNjywP/losar.jpg",
        type: "Blog",
        link: "/blog/losar-festival-the-tibetan-new-year",
        hint: "ladakh festival"
    },
    {
        slug: "buddha-purnima",
        title: "Buddha Purnima",
        image: "https://i.postimg.cc/L438TyHZ/buddha-purnima.webp",
        type: "Festival",
        link: "/festivals/buddha-purnima",
        hint: "buddha statue"
    }
];

export default function TorgyaFestivalBlogPage() {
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
                                    data-ai-hint="tawang monastery"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Lesser-Known Festivals</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Monastic Heritage</Badge>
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
                            <p>Torgya is a significant monastic festival celebrated at the famous Tawang Monastery in Arunachal Pradesh. It is a three-day celebration meant to chase away evil spirits and usher in prosperity for the community.</p>

                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">The Sacred Cham Dance</h3>
                            <p>The main attraction is the 'Chham', a ritualistic masked dance performed by the monks. These are not just performances; they are deep meditative practices believed to provide spiritual protection from natural calamities.</p>
                            
                            <div className="p-8 bg-white/5 border border-white/10 rounded-[32px] my-12 space-y-4">
                                <Sparkles className="w-8 h-8 text-[#4FD1C5]" />
                                <h4 className="text-xl font-bold text-white">A Sensory Immersion</h4>
                                <p className="text-sm">Intricately designed masks representing celestial beings, paired with the heart-throbbing music of gigantic horns and drums, create a truly otherworldly experience.</p>
                            </div>

                            <p>Torgya offers a captivating view of the region's spiritual heritage, allowing visitors to witness a living tradition preserved for centuries in the remote Himalayan landscape.</p>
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
