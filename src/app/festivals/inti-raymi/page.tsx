import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Sparkles, ShieldCheck, ArrowRight, Sun } from "lucide-react";
import Image from "next/image";
import { ShareButtons } from "@/components/ShareButtons";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Inti Raymi: The Incan Festival of the Sun | Utsavs",
  description: "Experience the ancient solar ritual of Peru. A grand theatrical reenactment of the Incan winter solstice ceremony in Cusco.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/Y2yDxX37/Inti-Raymi-Festival-of-the-Sun.jpg', width: 1200, height: 800, alt: 'Inti Raymi' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/Y2yDxX37/Inti-Raymi-Festival-of-the-Sun.jpg'],
  }
};

export default function IntiRaymiPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <main className="py-12 md:py-20">
                <div className="container mx-auto px-6 max-w-6xl space-y-16">
                    
                    <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none animate-in fade-in duration-700">
                        <div className="flex flex-col lg:flex-row items-stretch">
                            <div className="lg:w-[45%] relative min-h-[400px]">
                                <Image 
                                    src="https://i.postimg.cc/Y2yDxX37/Inti-Raymi-Festival-of-the-Sun.jpg" 
                                    fill 
                                    className="object-cover" 
                                    alt="Inti Raymi"
                                    data-ai-hint="inca festival"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Festival</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Solstice Transition</Badge>
                                    </div>
                                    <h1 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter text-white leading-none">Inti <br /> Raymi</h1>
                                    <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium">
                                        The Festival of the Sun. A majestic Peruvian celebration honoring the primordial Incan source of life and light at the winter solstice.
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
                                            <a href="#ceremony" className="flex items-center gap-3 text-[#9AA1C0] hover:text-white transition-colors group">
                                                <Sun className="w-5 h-5 text-[#E8A33D] group-hover:scale-110 transition-transform" />
                                                <span className="font-bold uppercase tracking-widest text-[10px]">Ceremony</span>
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </aside>
                        <main className="md:col-span-8 lg:col-span-9 space-y-24">
                            <section id="overview" className="scroll-mt-24 space-y-8">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Honoring the Sun God</h2>
                                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium prose max-w-none">
                                    <p>Inti Raymi, which means "Festival of the Sun" in Quechua, is a spectacular religious ceremony held in Cusco, Peru, every June 24th. Coinciding with the winter solstice, it honors the god Inti, the most revered deity in the Inca Empire.</p>
                                    <p>Revived in the 20th century as a grand theatrical reenactment, it has become one of South America's most significant cultural celebrations, drawing thousands to witness the ancient glory of the Inca.</p>
                                </div>
                            </section>

                            <section id="ceremony" className="scroll-mt-24 space-y-8">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">A Grand Reenactment</h2>
                                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium prose max-w-none">
                                   <p>The event unfolds across three historic locations, starting at the ancient Temple of the Sun (Qorikancha) and culminating at the fortress of Sacsayhuamán. Hundreds of performers in historically accurate costumes represent the Emperor, priests, and nobles, performing rituals to the sound of traditional music in an epic display of Incan heritage.</p>
                                </div>
                            </section>

                            <ShareButtons title="Inti Raymi: The Incan Festival of the Sun" />
                        </main>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
