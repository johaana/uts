import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Music, ShieldCheck, ArrowRight } from "lucide-react";
import Image from "next/image";
import { ShareButtons } from "@/components/ShareButtons";
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Carnival: The World's Biggest Party | Cultural Intelligence",
  description: "Experience the explosive joy of Carnival. From Rio's Sambadrome to global street parties, explore the traditions of this spectacular farewell to the flesh.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/0r1MZd3v/Carnival.jpg', width: 1200, height: 800, alt: 'Rio Carnival' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/0r1MZd3v/Carnival.jpg'],
  }
};

export default function CarnivalPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <main className="py-12 md:py-20">
                <div className="container mx-auto px-6 max-w-6xl space-y-16">
                    
                    <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none animate-in fade-in duration-700">
                        <div className="flex flex-col lg:flex-row items-stretch">
                            <div className="lg:w-[45%] relative min-h-[400px]">
                                <Image 
                                    src="https://i.postimg.cc/0r1MZd3v/Carnival.jpg" 
                                    fill 
                                    className="object-cover" 
                                    alt="Rio Carnival"
                                    data-ai-hint="brazil carnival"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E94368]/30 text-[#E94368] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Festival</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Lent Transition</Badge>
                                    </div>
                                    <h1 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter text-white leading-none">Carnival</h1>
                                    <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium">
                                        The World's Biggest Party. A spectacular farewell to the flesh, where music, dance, and anonymity dissolve social boundaries in a riot of color.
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
                                        <li>
                                            <a href="#overview" className="flex items-center gap-3 text-[#9AA1C0] hover:text-white transition-colors group">
                                                <BookOpen className="w-5 h-5 text-[#E94368] group-hover:scale-110 transition-transform" />
                                                <span className="font-bold uppercase tracking-widest text-[10px]">Overview</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#traditions" className="flex items-center gap-3 text-[#9AA1C0] hover:text-white transition-colors group">
                                                <Music className="w-5 h-5 text-[#E94368] group-hover:scale-110 transition-transform" />
                                                <span className="font-bold uppercase tracking-widest text-[10px]">Traditions</span>
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </aside>
                        <main className="md:col-span-8 lg:col-span-9 space-y-24">
                            <section id="overview" className="scroll-mt-24 space-y-8">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Farewell to the Flesh</h2>
                                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium prose max-w-none">
                                    <p>Carnival, celebrated in Brazil and other Catholic regions, marks the start of Lent. The name derives from 'carne vale', signifying a final period of revelry before 40 days of penance.</p>
                                    <p>The city of Rio de Janeiro hosts the biggest and most famous version, a vibrant showcase of Brazilian culture and the infectious rhythms of Samba.</p>
                                </div>
                            </section>

                            <section id="traditions" className="scroll-mt-24 space-y-8">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Sambadrome</h2>
                                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium">
                                   <p>The highlight is the official Samba Parade, where top schools compete with elaborate floats and thousands of dancers in spectacular costumes. It's a breathtaking spectacle that draws millions of spectators to witness the heart of Brazilian spirit.</p>
                                </div>
                            </section>

                            <ShareButtons title="Carnival: The World's Biggest Party" />
                        </main>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
