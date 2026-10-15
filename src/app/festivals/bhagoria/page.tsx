import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Heart, ShieldCheck, ArrowRight } from "lucide-react";
import Image from "next/image";
import { ShareButtons } from "@/components/ShareButtons";
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Bhagoria: India's Unique Matchmaking Festival | Utsavs",
  description: "Discover the unique matchmaking festival of the Bhil and Bhilala tribes. A vibrant celebration of choice and courtship in Madhya Pradesh.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/zvW3zpnn/Bhagoria.jpg', width: 1200, height: 800, alt: 'Bhagoria Festival' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/zvW3zpnn/Bhagoria.jpg'],
  }
};

export default function BhagoriaPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <main className="py-12 md:py-20">
                <div className="container mx-auto px-6 max-w-6xl space-y-16">
                    
                    <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none animate-in fade-in duration-700">
                        <div className="flex flex-col lg:flex-row items-stretch">
                            <div className="lg:w-[45%] relative min-h-[400px]">
                                <Image 
                                    src="https://i.postimg.cc/zvW3zpnn/Bhagoria.jpg" 
                                    fill 
                                    className="object-cover" 
                                    alt="Bhagoria Festival"
                                    data-ai-hint="tribal festival"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E94368]/30 text-[#E94368] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Tribal Tradition</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Lunar Cycle</Badge>
                                    </div>
                                    <h1 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter text-white leading-none">Bhagoria</h1>
                                    <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium">
                                        Love on the Run. A vibrant week-long celebration in Madhya Pradesh where choice and courtship are celebrated as a sacred, joyful tradition.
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

                    <div className="grid md:grid-cols-12 gap-12 items-start">
                        <aside className="hidden md:block md:col-span-4 lg:col-span-3">
                            <div className="sticky top-28">
                                <div className="p-8 border-l-4 border-[#E94368] bg-[#E94368]/5 rounded-r-[32px] text-left">
                                    <h2 className="font-headline text-2xl font-bold mb-8 text-white">In This Article</h2>
                                    <ul className="space-y-6">
                                        <li>
                                            <a href="#story" className="flex items-center gap-3 text-[#9AA1C0] hover:text-white transition-colors group">
                                                <BookOpen className="w-5 h-5 text-[#E94368] group-hover:scale-110 transition-transform" />
                                                <span className="font-bold uppercase tracking-widest text-[10px]">The Story</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#ritual" className="flex items-center gap-3 text-[#9AA1C0] hover:text-white transition-colors group">
                                                <Heart className="w-5 h-5 text-[#E94368] group-hover:scale-110 transition-transform" />
                                                <span className="font-bold uppercase tracking-widest text-[10px]">The Ritual</span>
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </aside>
                        <main className="md:col-span-8 lg:col-span-9 space-y-16 text-left">
                            <section id="story" className="scroll-mt-24">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white mb-8">A Festival of Courtship</h2>
                                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                                    <p>In the heart of tribal India, in the districts of Madhya Pradesh, a unique and colorful festival unfolds that turns traditional courtship on its head. This is the Bhagoria festival, a vibrant week-long celebration that is, at its core, a grand matchmaking fair for the Bhil and Bhilala tribes.</p>
                                    <p>Held in the week leading up to Holi, Bhagoria is a time for young men and women to choose their life partners in a public, playful, and consensual manner. The word 'Bhagoria' comes from the Hindi word 'bhagna', which means 'to elope'. It is a festival where elopement is not a rebellion, but a celebrated and socially sanctioned tradition.</p>
                                </div>
                            </section>

                            <section id="ritual" className="scroll-mt-24">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white mb-8">The Red Powder of Consent</h2>
                                <div className="p-10 bg-white/5 border border-white/10 rounded-[32px] space-y-6">
                                    <h3 className="font-headline text-2xl font-bold text-[#E94368]">A Playful Proposal</h3>
                                    <p className="text-[#9AA1C0] text-lg leading-relaxed font-medium">
                                        During the festival, a special market, or 'haat', is set up. Young men and women, dressed in their finest traditional attire, roam the fair, eyeing potential partners. When a boy likes a girl, he approaches her and gently applies red 'gulal' (powder) on her face. If the girl feels the same way, she reciprocates by applying gulal on his face.
                                    </p>
                                    <p className="text-[#9AA1C0] text-lg leading-relaxed font-medium">
                                        This simple, colorful exchange is a public declaration of mutual consent. Following this, the couple traditionally 'elopes'—they run away together from the fair. This elopement is a formality, and they later return to seek the blessings and formal approval of their families.
                                    </p>
                                </div>
                            </section>

                            <ShareButtons title="Bhagoria: India's Unique Matchmaking Festival" />
                        </main>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
