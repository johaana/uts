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
    title: "Chasing Away the Old Year with a Bang: The Story of Losar", 
    image: "https://i.postimg.cc/9QtNjywP/losar.jpg",
    excerpt: "Discover the Losar festival, a vibrant celebration marking the Tibetan New Year with colorful rituals, music, and dance in Sikkim and Ladakh."
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
};

const relatedContent: RelatedItem[] = [
    {
        slug: "hemis-tsechu",
        title: "Hemis Tsechu",
        image: "https://i.postimg.cc/J0P4xMJM/hemis-tsechu.webp",
        type: "Festival",
        link: "/festivals/hemis-tsechu",
        hint: "ladakh festival"
    },
    {
        slug: "buddha-purnima",
        title: "Buddha Purnima",
        image: "https://i.postimg.cc/L438TyHZ/buddha-purnima.webp",
        type: "Festival",
        link: "/festivals/buddha-purnima",
        hint: "buddha statue"
    },
    {
        slug: "chinese-new-year",
        title: "Chinese New Year",
        image: "https://i.postimg.cc/TYb4tV14/chinese-new-year.webp",
        type: "Festival",
        link: "/festivals/chinese-new-year",
        hint: "dragon dance"
    }
];

export default function LosarFestivalBlogPage() {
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
                                    data-ai-hint="ladakh festival"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Lesser-Known Festivals</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Himalayan Heritage</Badge>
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
                            <h2 className="font-headline text-3xl font-bold text-white mb-6">Welcoming a New Beginning</h2>
                            <p>The Losar Festival is the most important celebration for Tibetan Buddhists in India, marking the beginning of their New Year. Celebrated with great fervor in regions like Ladakh, Sikkim, and Arunachal Pradesh, Losar is a vibrant 15-day festival that combines sacred rituals, traditional performances, and joyous family gatherings.</p>

                            <h2 className="font-headline text-3xl font-bold text-white mt-12 mb-6">Preparing for Prosperity</h2>
                            <p>Preparations for Losar begin weeks in advance. Homes are thoroughly cleaned and decorated with auspicious symbols to ward off evil spirits and welcome the new year. Old and unused items are discarded, symbolizing the letting go of the past. Lavish offerings, known as 'Lama Losar', are made at monasteries and home altars.</p>

                            <h3 className="font-headline text-2xl font-bold text-white mt-12 mb-6">The Rituals and Celebrations:</h3>
                            <ul className="space-y-4 list-none p-0">
                                <li className="bg-white/5 p-6 rounded-2xl border border-white/10"><strong>Cham Dance:</strong> The festival's main attraction is the sacred masked dance, or 'Cham', performed by monks in monasteries.</li>
                                <li className="bg-white/5 p-6 rounded-2xl border border-white/10"><strong>Religious Offerings:</strong> Special prayers are offered to deities like Goddess Palden Lhamo, the supreme protector of Dharma.</li>
                                <li className="bg-white/5 p-6 rounded-2xl border border-white/10"><strong>Community Feasting:</strong> People visit each other, exchange greetings of "Tashi Delek", and share special festive foods like 'Guthuk' (a noodle soup).</li>
                            </ul>
                            
                            <p className="mt-8">Experiencing the Losar festival is a unique opportunity to witness the rich cultural and spiritual traditions of the Himalayan region. It's a celebration that beautifully blends solemn ritual with exuberant joy.</p>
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
