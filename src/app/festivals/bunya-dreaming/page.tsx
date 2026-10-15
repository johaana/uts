import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, MessageSquareQuote, ShieldCheck, ArrowRight } from "lucide-react";
import Image from "next/image";
import { ShareButtons } from "@/components/ShareButtons";
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Bunya Dreaming: A Celebration of First Peoples' Culture | Utsavs",
  description: "Discover Bunya Dreaming, the traditional gathering of Aboriginal groups in Australia. Learn about the sacred Bunya tree and Indigenous heritage.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/RVkPkNyb/The-Bunya-Dreaming-Festival-Australia-1.png', width: 1200, height: 800, alt: 'Bunya Dreaming' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/RVkPkNyb/The-Bunya-Dreaming-Festival-Australia-1.png'],
  }
};

export default function BunyaDreamingPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <main className="py-12 md:py-20">
                <div className="container mx-auto px-6 max-w-6xl space-y-16">
                    
                    <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none animate-in fade-in duration-700">
                        <div className="flex flex-col lg:flex-row items-stretch">
                            <div className="lg:w-[45%] relative min-h-[400px]">
                                <Image 
                                    src="https://i.postimg.cc/RVkPkNyb/The-Bunya-Dreaming-Festival-Australia-1.png" 
                                    fill 
                                    className="object-cover" 
                                    alt="Bunya Dreaming Festival"
                                    data-ai-hint="aboriginal festival"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Tradition</Badge>
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Multi-Year Cycle</Badge>
                                    </div>
                                    <h1 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter text-white leading-none">Bunya <br /> Dreaming</h1>
                                    <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium">
                                        A Celebration of First Peoples' Culture. An ancient revival honoring the sacred Bunya Pine and the enduring spirit of connection.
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
                                <div className="p-8 border-l-4 border-[#4FD1C5] bg-[#4FD1C5]/5 rounded-r-[32px] text-left">
                                    <h2 className="font-headline text-2xl font-bold mb-8 text-white">In This Article</h2>
                                    <ul className="space-y-6">
                                        <li>
                                            <a href="#overview" className="flex items-center gap-3 text-[#9AA1C0] hover:text-white transition-colors group">
                                                <BookOpen className="w-5 h-5 text-[#4FD1C5] group-hover:scale-110 transition-transform" />
                                                <span className="font-bold uppercase tracking-widest text-[10px]">Overview</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#significance" className="flex items-center gap-3 text-[#9AA1C0] hover:text-white transition-colors group">
                                                <MessageSquareQuote className="w-5 h-5 text-[#4FD1C5] group-hover:scale-110 transition-transform" />
                                                <span className="font-bold uppercase tracking-widest text-[10px]">Significance</span>
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </aside>
                        <main className="md:col-span-8 lg:col-span-9 space-y-24">
                            <section id="overview" className="scroll-mt-24 space-y-8">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">An Ancient Gathering Revived</h2>
                                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium prose max-w-none">
                                    <p>The Bunya Dreaming is a deeply significant festival for the First Peoples of Australia. It is a modern revival of an ancient tradition: a major gathering of various Aboriginal groups held to coincide with the harvest of the Bunya Pine nut.</p>
                                    <p>These nuts were a staple food source for generations, and the gathering was a time for feasting, ceremony, and law-making.</p>
                                </div>
                            </section>

                            <section id="significance" className="scroll-mt-24 space-y-8">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Culture and Connection</h2>
                                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium">
                                   <p>Held on the Sunshine Coast, Bunya Dreaming is a vibrant celebration of music, dance, storytelling, and art. It invites all people to come together to experience the richness and resilience of Australia's First Nations' culture, centered around the sacred Bunya tree.</p>
                                </div>
                            </section>

                            <ShareButtons title="Bunya Dreaming: First Peoples' Culture" />
                        </main>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
