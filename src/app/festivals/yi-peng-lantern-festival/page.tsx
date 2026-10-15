import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Sparkles, ShieldCheck, ArrowRight, MessageSquareQuote } from "lucide-react";
import Image from "next/image";
import { ShareButtons } from "@/components/ShareButtons";
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Yi Peng Lantern Festival: Thailand's Sky of Stars | Utsavs",
  description: "Experience the magic of the Yi Peng Lantern Festival in Chiang Mai. Learn about the Lanna tradition of releasing sky lanterns to welcome good fortune.",
};

export default function YiPengPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <main className="py-12 md:py-20">
                <div className="container mx-auto px-6 max-w-6xl space-y-16">
                    
                    <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none animate-in fade-in duration-700">
                        <div className="flex flex-col lg:flex-row items-stretch">
                            <div className="lg:w-[45%] relative min-h-[400px]">
                                <Image 
                                    src="https://i.postimg.cc/XJs7rMdt/Yi-Peng-Lantern-Festival-Thailand.webp" 
                                    fill 
                                    className="object-cover" 
                                    alt="Yi Peng Lantern Festival"
                                    data-ai-hint="sky lanterns"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Festival</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Lunar Cycle</Badge>
                                    </div>
                                    <h1 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter text-white leading-none">Yi Peng</h1>
                                    <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium">
                                        The Sky of Stars. A breathtaking Lanna celebration in Northern Thailand where thousands of lanterns carry wishes and light into the night sky.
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
                                            <a href="#rituals" className="flex items-center gap-3 text-[#9AA1C0] hover:text-white transition-colors group">
                                                <Sparkles className="w-5 h-5 text-[#E8A33D] group-hover:scale-110 transition-transform" />
                                                <span className="font-bold uppercase tracking-widest text-[10px]">The Ritual</span>
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </aside>
                        <main className="md:col-span-8 lg:col-span-9 space-y-24">
                            <section id="overview" className="scroll-mt-24 space-y-8">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">A River of Stars</h2>
                                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium prose max-w-none">
                                    <p>Yi Peng is a Lanna festival celebrated in Northern Thailand, most famously in Chiang Mai. It coincides with Loi Krathong and marks a time of spiritual reflection and collective beauty.</p>
                                    <p>The iconic sight of thousands of illuminated lanterns ('khom loi') floating toward the heavens creates a surreal, magical atmosphere, representing a shared moment of hope and letting go.</p>
                                </div>
                            </section>

                            <section id="rituals" className="scroll-mt-24 space-y-12">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Making Merit</h2>
                                <div className="space-y-8 text-[#9AA1C0] text-lg leading-relaxed font-medium prose max-w-none">
                                   <p>Releasing a lantern is a deeply symbolic act—it represents letting go of the past year's misfortunes and worries. It is a way to make merit in the Buddhist tradition, pay respect to the Buddha, and welcome fresh beginnings with a clean spirit.</p>
                                   <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                                      <MessageSquareQuote className="w-8 h-8 text-[#4FD1C5] mb-4" />
                                      <p className="text-xl font-serif italic text-white/90">"As the lantern rises, the burden falls away."</p>
                                   </Card>
                                </div>
                            </section>

                            <ShareButtons title="Yi Peng Lantern Festival: Thailand's Sky of Stars" />
                        </main>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
