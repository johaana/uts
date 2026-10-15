import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Zap, ShieldCheck } from "lucide-react";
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
    title: "Gods, Guts, and Glory: A Journey into the World's Most Extreme Festivals", 
    image: "https://i.postimg.cc/Hx8kz3vf/theemithi.jpg",
    excerpt: "From walking on fire to enduring physical pain, some festivals push the boundaries of human endurance. We explore the profound faith that fuels them."
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
};

const relatedContent: RelatedItem[] = [
    {
        slug: "thaipusam",
        title: "Thaipusam's Intense Rituals",
        image: "https://i.postimg.cc/cJbJfPhR/thaipusam.webp",
        type: "Festival",
        link: "/festivals/thaipusam",
        hint: "kavadi"
    },
    {
        slug: "theemithi",
        title: "A Walk Through Fire",
        image: "https://i.postimg.cc/Hx8kz3vf/theemithi.jpg",
        type: "Festival",
        link: "/festivals/theemithi",
        hint: "fire walking"
    },
    {
        slug: "kumbh-mela-a-dip-in-immortality",
        title: "The Myth Behind the World's Largest Gathering",
        image: "https://i.postimg.cc/ncg3FqB3/kumbh-mela-2.jpg",
        type: "Blog",
        link: "/blog/kumbh-mela-a-dip-in-immortality",
        hint: "kumbh mela pilgrimage"
    }
];

export default function ExtremeFestivalsPage() {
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
                                    data-ai-hint="fire walking"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E94368]/30 text-[#E94368] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Deep Dive</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Human Endurance</Badge>
                                    </div>
                                    <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter text-white leading-none">{post.title}</h1>
                                    <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium">
                                        {post.excerpt}
                                    </p>
                                </div>
                                <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <Zap className="w-4 h-4 text-[#E8A33D]" />
                                        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#6E7495]">Written by Team Utsavs</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <div className="max-w-4xl mx-auto space-y-12 text-left">
                        <article className="prose prose-invert max-w-none text-[#9AA1C0] text-lg leading-relaxed font-medium">
                            <p>Around the world, faith is not always a quiet, contemplative affair. Sometimes, it is a raw, visceral, and breathtaking display of human endurance. Some cultural and religious festivals push the boundaries of the body and mind.</p>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">Thaipusam: The Burden of Devotion</h3>
                            <p>In a stunning display of faith, Tamil Hindu devotees during Thaipusam offer their bodies as a canvas of penance to Lord Murugan. The iconic 'Kavadi Aattam' (Burden Dance) involves carrying elaborate structures, often pierced directly into the skin with hooks and skewers.</p>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">Theemithi: A Walk Through Fire</h3>
                            <p>To honor the goddess Draupadi, devotees in South India and Singapore walk barefoot across a long pit of burning embers. It reenacts the moment from the Mahabharata where Draupadi proved her purity by walking through fire, emerging unharmed.</p>
                            
                            <div className="my-12 flex justify-center">
                                <Image src="https://i.postimg.cc/5yrkPw0H/Krampusnacht.avif" alt="Krampusnacht" width={700} height={450} className="rounded-2xl shadow-xl" data-ai-hint="krampus"/>
                            </div>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">Krampusnacht: The Night of the Demon</h3>
                            <p>In Austria and parts of Germany, men dress as Krampus, a horned, demonic creature who is said to punish naughty children. It's a folk tradition that represents the darker, pre-Christian roots of winter celebrations.</p>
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
