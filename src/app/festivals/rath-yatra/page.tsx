import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Sparkles, ShieldCheck, ArrowRight, CheckCircle } from "lucide-react";
import Image from "next/image";
import { ShareButtons } from "@/components/ShareButtons";
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Rath Yatra: The Grand Chariot Festival of Puri | Utsavs",
  description: "Experience the monumental Rath Yatra festival. Learn about the annual journey of Lord Jagannath and the profound spirit of communal devotion in Odisha.",
};

export default function RathYatraPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <main className="py-12 md:py-20">
                <div className="container mx-auto px-6 max-w-6xl space-y-16">
                    
                    <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none animate-in fade-in duration-700">
                        <div className="flex flex-col lg:flex-row items-stretch">
                            <div className="lg:w-[45%] relative min-h-[400px]">
                                <Image 
                                    src="https://i.postimg.cc/kXC7f44W/rath-yatra.jpg" 
                                    fill 
                                    className="object-cover" 
                                    alt="Rath Yatra Chariots"
                                    data-ai-hint="chariot festival"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Spectacle</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Lunisolar Cycle</Badge>
                                    </div>
                                    <h1 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter text-white leading-none">Rath <br /> Yatra</h1>
                                    <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium">
                                        The Chariot Festival. A monumental display of faith where Lord Jagannath and his siblings journey out of the temple to meet the world.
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
                                <div className="p-8 border-l-4 border-[#E8A33D] bg-[#E8A33D]/5 rounded-r-[32px]">
                                    <h2 className="font-headline text-2xl font-bold mb-8 text-white">In This Article</h2>
                                    <ul className="space-y-6">
                                        <li>
                                            <a href="#overview" className="flex items-center gap-3 text-[#9AA1C0] hover:text-white transition-colors group">
                                                <BookOpen className="w-5 h-5 text-[#E8A33D] group-hover:scale-110 transition-transform" />
                                                <span className="font-bold uppercase tracking-widest text-[10px]">Overview</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#traditions" className="flex items-center gap-3 text-[#9AA1C0] hover:text-white transition-colors group">
                                                <Sparkles className="w-5 h-5 text-[#E8A33D] group-hover:scale-110 transition-transform" />
                                                <span className="font-bold uppercase tracking-widest text-[10px]">The Journey</span>
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </aside>
                        <main className="md:col-span-8 lg:col-span-9 space-y-24">
                            <section id="overview" className="scroll-mt-24 space-y-8">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Meeting the Devotees</h2>
                                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium prose max-w-none">
                                    <p>Rath Yatra is centered around the annual journey of Lord Jagannath, Lord Balabhadra, and Subhadra. It is uniquely powerful because the deities leave the inner sanctum of the temple to mingle with the masses.</p>
                                    <p>Millions gather in Puri, Odisha, to pull the massive wooden chariots, a collective act of service that is believed to cleanse the soul and foster universal brotherhood.</p>
                                </div>
                            </section>

                            <section id="traditions" className="scroll-mt-24 space-y-12">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Great Procession</h2>
                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="p-8 bg-white/5 border border-white/10 rounded-[32px] space-y-4">
                                        <ShieldCheck className="w-8 h-8 text-[#4FD1C5]" />
                                        <h4 className="text-xl font-bold text-white uppercase tracking-tight">Massive Chariots</h4>
                                        <p className="text-sm text-[#9AA1C0] leading-relaxed">Three new, towering chariots are constructed annually from specific wood, representing the distinct identity of each deity.</p>
                                    </div>
                                    <div className="p-8 bg-white/5 border border-white/10 rounded-[32px] space-y-4">
                                        <CheckCircle className="w-8 h-8 text-[#E8A33D]" />
                                        <h4 className="text-xl font-bold text-white uppercase tracking-tight">Pulling the Ropes</h4>
                                        <p className="text-sm text-[#9AA1C0] leading-relaxed">Devotees consider it a lifelong blessing to touch the ropes or pull the chariots, symbolizing a path towards spiritual liberation.</p>
                                    </div>
                                </div>
                            </section>

                            <ShareButtons title="Rath Yatra: The Grand Chariot Festival of Puri" />
                        </main>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
