import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, BookOpen, Heart } from "lucide-react";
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
    title: "Cracking the Code: The Hidden Meaning Behind Breaking a Coconut", 
    image: "https://i.postimg.cc/dVF0D97h/coconut.webp",
    excerpt: "Uncover the deep spiritual symbolism behind the common practice of breaking a coconut. From shattering the ego to its representation as the 'fruit of the gods.'"
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
};

const relatedContent: RelatedItem[] = [
    {
        slug: "ganesh-chaturthi",
        title: "Ganesh Chaturthi",
        image: "https://i.postimg.cc/SNGxJ8VJ/ganesh-chaturthi-festival.jpg",
        type: "Festival",
        link: "/festivals/ganesh-chaturthi",
        hint: "ganesha idol"
    },
    {
        slug: "home-puja-guide-for-beginners",
        title: "Setting Up a Home Puja",
        image: "https://i.postimg.cc/brM9vjDZ/Diya-diwali.webp",
        type: "Blog",
        link: "/blog/home-puja-guide-for-beginners",
        hint: "home altar"
    }
];

export default function BreakingCoconutsBlogPage() {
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
                                    data-ai-hint="coconut ritual"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E94368]/30 text-[#E94368] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Deep Dive</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Sacred Science</Badge>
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
                            <p>From starting a journey to celebrating a festival, the act of breaking a coconut is a profound symbolic act deeply rooted in Hindu philosophy. Smashing a coconut is not a random superstition; it is a physical prayer of surrender.</p>

                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">The Symbol of the Ego</h3>
                            <p>The most important interpretation is the shattering of the human ego ('ahamkara'). The hard, outer shell represents the rigid ego—our false identification with the physical self. By breaking it, a devotee symbolically offers up their pride at the feet of the divine, asking for the purity within to be revealed.</p>
                            
                            <div className="p-8 bg-white/5 border border-white/10 rounded-[32px] my-12 space-y-4">
                                <Heart className="w-8 h-8 text-[#E94368]" />
                                <h4 className="text-xl font-bold text-white">Inner Purity</h4>
                                <p className="text-sm">The white flesh represents the mind, and the sweet water represents spiritual consciousness. The three marks on the coconut are likened to the three eyes of Lord Shiva—the eyes of wisdom.</p>
                            </div>

                            <p>Ultimately, the coconut serves as a 'sattvic' (pure) offering, representing the human head without the need for sacrifice, making it a worthy gift for the gods.</p>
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
