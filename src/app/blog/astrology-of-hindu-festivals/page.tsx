import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Moon } from "lucide-react";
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
    title: "Why Is Diwali Always on a New Moon? The Cosmic Logic Behind Hindu Festivals", 
    image: "https://i.postimg.cc/6QW6958g/astrology-festivals.jpg",
    excerpt: "Why is Diwali tied to the new moon, while Holi is on a full moon? This deep dive explores the fascinating logic of the Hindu lunisolar calendar."
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
};

const relatedContent: RelatedItem[] = [
    {
        slug: "makar-sankranti",
        title: "Makar Sankranti",
        image: "https://i.postimg.cc/gJrdvSxD/makar-sankranti.jpg",
        type: "Festival",
        link: "/festivals/makar-sankranti",
        hint: "kites festival"
    },
    {
        slug: "diwali",
        title: "Diwali",
        image: "https://i.postimg.cc/SjF8HhM1/Diwali2.jpg",
        type: "Festival",
        link: "/festivals/diwali",
        hint: "diwali celebration"
    },
    {
        slug: "kumbh-mela-a-dip-in-immortality",
        title: "Kumbh Mela: A Spiritual Gathering",
        image: "https://i.postimg.cc/ncg3FqB3/kumbh-mela-2.jpg",
        type: "Blog",
        link: "/blog/kumbh-mela-a-dip-in-immortality",
        hint: "kumbh mela pilgrimage"
    }
];

export default function AstrologyFestivalsBlogPage() {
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
                                    data-ai-hint="zodiac calendar"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Deep Dive</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Lunisolar Logic</Badge>
                                    </div>
                                    <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter text-white leading-none">{post.title}</h1>
                                    <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium">
                                        {post.excerpt}
                                    </p>
                                </div>
                                <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <Moon className="w-4 h-4 text-[#E8A33D]" />
                                        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#6E7495]">Written by Team Utsavs</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <div className="max-w-4xl mx-auto space-y-12">
                        <article className="prose prose-invert max-w-none text-[#9AA1C0] text-lg leading-relaxed font-medium">
                            <p>Have you ever wondered why Hindu festival dates seem to shift every year in the Western Gregorian calendar? This isn't random; it's a beautifully precise system. The Hindu festival calendar is a masterpiece of ancient science, a sophisticated 'Panchang' based on a lunisolar system that intricately weaves together the movements of the sun and the moon.</p>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">Solar vs. Lunar: The Two Great Rhythms</h3>
                            <p>To understand the festival calendar, one must first understand its two main components:</p>
                            <ul>
                                <li><strong>The Solar Calendar:</strong> Based on the sun's journey through the zodiac signs. When the sun enters a new zodiac sign (a 'Rashi'), it's called a 'Sankranti'. The most famous is <Link href="/festivals/makar-sankranti" className="text-[#4FD1C5] hover:underline">Makar Sankranti</Link>.</li>
                                <li><strong>The Lunar Calendar:</strong> Based on the phases of the moon. Each month is divided into two fortnights: the 'Shukla Paksha' (waxing) and the 'Krishna Paksha' (waning). Most festivals are timed according to the lunar 'tithi' (day).</li>
                            </ul>
                            <p>The Hindu calendar brilliantly reconciles these two by adding an extra month ('Adhik Maas') every 2.5 to 3 years, ensuring that festivals stay anchored to their appropriate seasons.</p>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">Cosmic Timings: Why Festivals Happen When They Do</h3>
                            
                            <h4><Link href="/festivals/diwali" className="text-[#4FD1C5] hover:underline">Diwali</Link>: The Darkest Night for the Brightest Light</h4>
                            <p>Diwali falls on the 'Amavasya' (new moon) of the month of Kartik. This is the darkest night of the month. The spiritual symbolism is profound: it is on this darkest night that millions of diyas are lit, symbolizing the power of light to overcome spiritual darkness and ignorance.</p>
                            
                            <h4><Link href="/festivals/holi" className="text-[#4FD1C5] hover:underline">Holi</Link>: The Full Moon of Joy and Release</h4>
                            <p>In contrast, Holi is celebrated on the 'Purnima' (full moon) of the month of Phalguna. The full moon is traditionally associated with heightened emotions and culmination. Holi, being a festival of catharsis and joyous release, is perfectly timed to this lunar peak.</p>

                            <blockquote className="bg-white/5 border-white/10 p-8 rounded-2xl italic font-serif text-white/90">
                                <p>The Hindu calendar is not just about marking time; it's about marking sacred time, aligning human consciousness with the celestial energies of the sun, moon, and planets.</p>
                            </blockquote>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">Kumbh Mela: A Rare Planetary Alignment</h3>
                            <p>The timing of the <Link href="/blog/kumbh-mela-a-dip-in-immortality" className="text-[#4FD1C5] hover:underline">Kumbh Mela</Link> depends on much rarer and more complex set of astrological calculations. It involves specific positions of Jupiter, the Sun, and the Moon in different zodiac signs, creating an exceptionally auspicious time for a spiritual dip.</p>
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
