import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Sparkles, MessageSquareQuote, ShieldCheck, ArrowRight } from "lucide-react";
import Image from "next/image";
import { ShareButtons } from "@/components/ShareButtons";
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Cherry Blossom Festival (Hanami): Japan's Fleeting Beauty | Utsavs",
  description: "Experience the magic of Hanami. Learn about the Japanese tradition of appreciating the transient beauty of sakura blossoms.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/htb3BK98/cherry-blossom-festival.jpg', width: 1200, height: 800, alt: 'Cherry Blossom Festival' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/htb3BK98/cherry-blossom-festival.jpg'],
  }
};

const pageSections = [
    { id: "overview", title: "Overview", icon: BookOpen },
    { id: "traditions", title: "Traditions", icon: Sparkles },
    { id: "significance", title: "Significance", icon: MessageSquareQuote },
];

export default function CherryBlossomFestivalPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <main className="py-12 md:py-20">
                <div className="container mx-auto px-6 max-w-6xl space-y-16">
                    
                    <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none animate-in fade-in duration-700">
                        <div className="flex flex-col lg:flex-row items-stretch">
                            <div className="lg:w-[45%] relative min-h-[400px]">
                                <Image 
                                    src="https://i.postimg.cc/htb3BK98/cherry-blossom-festival.jpg" 
                                    fill 
                                    className="object-cover" 
                                    alt="Cherry Blossom Festival"
                                    data-ai-hint="cherry blossoms"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E94368]/30 text-[#E94368] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Seasonal Festival</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Fixed Cycle</Badge>
                                    </div>
                                    <h1 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter text-white leading-none">Hanami</h1>
                                    <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium">
                                        Fleeting Beauty. Japan's iconic celebration of the transient, breathtaking arrival of spring and the blossoming of sakura.
                                    </p>
                                </div>
                                
                                <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <ShieldCheck className="w-5 h-5 text-[#4FD1C5]" />
                                        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#4FD1C5]">Verified Records</span>
                                    </div>
                                    <Link href="/date-intelligence">
                                        <Button variant="ghost" className="text-white uppercase font-bold text-[10px] tracking-widest hover:bg-white/5">
                                            Check Live Date <ArrowRight className="ml-2 w-4 h-4" />
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <div className="grid md:grid-cols-12 gap-12 items-start text-left">
                        <aside className="hidden md:block md:col-span-4 lg:col-span-3">
                            <div className="sticky top-28">
                                <div className="p-8 border-l-4 border-[#E94368] bg-[#E94368]/5 rounded-r-[32px] text-left">
                                    <h2 className="font-headline text-2xl font-bold mb-8 text-white">In This Article</h2>
                                    <ul className="space-y-6">
                                        {pageSections.map(section => (
                                            <li key={section.id}>
                                                <a href={`#${section.id}`} className="flex items-center gap-3 text-[#9AA1C0] hover:text-white transition-colors group">
                                                    <section.icon className="w-5 h-5 text-[#E94368] group-hover:scale-110 transition-transform" />
                                                    <span className="font-bold uppercase tracking-widest text-[10px]">{section.title}</span>
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </aside>
                        <main className="md:col-span-8 lg:col-span-9 space-y-24">
                            <section id="overview" className="scroll-mt-24 space-y-8">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Art of Viewing</h2>
                                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium prose max-w-none">
                                    <p>Hanami (flower viewing) is one of Japan's most beloved traditions. It is the centuries-old practice of appreciating the short-lived beauty of 'sakura' (cherry blossoms) as they bloom across the country.</p>
                                    <p>It's a time for people to gather with loved ones to celebrate the arrival of spring and reflect on the beauty of nature.</p>
                                </div>
                            </section>

                            <section id="traditions" className="scroll-mt-24 space-y-8">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Picnics Under Petals</h2>
                                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium">
                                   <p>People spread out blue tarps in parks and along riverbanks for outdoor parties. As evening falls, 'yozakura' (night sakura) begins, where lanterns illuminate the blossoms, creating a magical and romantic atmosphere.</p>
                                </div>
                            </section>

                            <section id="significance" className="scroll-mt-24 space-y-12">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Mono no Aware</h2>
                                <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                                    <p className="text-xl font-serif italic text-white/90 leading-relaxed mb-6">
                                        "The gentle sadness for the passing of things."
                                    </p>
                                    <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium">
                                        The cherry blossom represents mortality and mindfulness. Because the blossoms are so beautiful yet so short-lived, they remind us to cherish every moment. Hanami is a time to appreciate the transient nature of life itself.
                                    </p>
                                </Card>
                            </section>

                            <ShareButtons title="Cherry Blossom Festival: Japan's Fleeting Beauty" />
                        </main>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
