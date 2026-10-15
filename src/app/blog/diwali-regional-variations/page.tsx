import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Globe } from "lucide-react";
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
    title: "One Season, Many Lights: How Diwali is Celebrated Across the World", 
    image: "https://i.postimg.cc/mg1bYqXc/Diwali-blog-same-fest.jpg",
    excerpt: "Diwali is a constellation of rituals, myths, and community habits. Discover how the 'Festival of Lights' is refracted into different local logics across regions."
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
        slug: "kukur-tihar",
        title: "Kukur Tihar: Nepal's 'Day of the Dogs'",
        image: "https://i.postimg.cc/RCcT1Twd/kukur-tihar1.avif",
        type: "Festival",
        link: "/festivals/kukur-tihar",
        hint: "dog worship"
    }
];

export default function DiwaliVariationsBlogPage() {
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
                                    data-ai-hint="diwali collage"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Deep Dive</Badge>
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Global Perspective</Badge>
                                    </div>
                                    <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter text-white leading-none">{post.title}</h1>
                                    <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium">
                                        {post.excerpt}
                                    </p>
                                </div>
                                <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <Globe className="w-4 h-4 text-[#4FD1C5]" />
                                        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#6E7495]">Written by Team Utsavs</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <div className="max-w-4xl mx-auto space-y-12">
                        <article className="prose prose-invert max-w-none text-[#9AA1C0] text-lg leading-relaxed font-medium">
                            <p className="text-2xl font-serif italic text-white/90 border-l-4 border-[#4FD1C5] pl-8 py-2">
                                Diwali is famous as the “Festival of Lights,” but across South Asia and the diaspora, the same season is a constellation of varied rituals and habits.
                            </p>
                            
                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">Regional Nuance in India</h3>
                            <p><strong>North India:</strong> Here, the central story is usually Rama’s return to Ayodhya. Families light lamps, exchange sweets, and participate in Lakshmi puja.</p>
                            <p><strong>South India:</strong> Many households centre on Naraka Chaturdashi, celebrating Krishna’s defeat of Narakasura with pre-dawn oil baths and sweet feasts.</p>
                            <p><strong>Eastern India:</strong> For Bengalis, Diwali night often becomes Kali Puja, a fierce and ecstatic worship of the goddess Kali.</p>
                            
                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">Global Celebrations</h3>
                            
                            <h4 className="text-white font-bold text-xl mt-8 mb-4">Nepal (Tihar)</h4>
                            <p>Known as Tihar, it's a unique five-day festival with days focused on crows, dogs (Kukur Tihar), cows, the self, and sibling blessings.</p>

                            <h4 className="text-white font-bold text-xl mt-8 mb-4">Singapore & Malaysia</h4>
                            <p>Little India in Singapore becomes a vibrant hub with Deepavali light-ups, festive bazaars, and open-air concerts, reflecting Tamil traditions.</p>

                            <h4 className="text-white font-bold text-xl mt-8 mb-4">United States & UK</h4>
                            <p>From New York to Leicester, the diaspora celebrates with immence zeal. Major landmarks are illuminated, and community festivals bring the spirit of Diwali to the West.</p>

                            <blockquote className="bg-white/5 border-white/10 p-8 rounded-2xl italic font-serif text-white/90 mt-12">
                                <p>Diwali season is a lesson in cultural pluralism: one season of rituals, refracted into many local logics. The trick for modern celebrants is to keep the light and adapt the practice.</p>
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
