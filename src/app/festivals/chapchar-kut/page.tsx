import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Sparkles, Music, ShieldCheck, ArrowRight } from "lucide-react";
import Image from "next/image";
import { ShareButtons } from "@/components/ShareButtons";
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Chapchar Kut: Mizoram's Biggest Spring Festival | Utsavs",
  description: "Experience the vibrant spirit of Chapchar Kut. Learn about the Mizo harvest traditions and the mesmerizing bamboo dance.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/G2NRzFY1/chapchar-kut1.jpg', width: 1200, height: 800, alt: 'Chapchar Kut' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/G2NRzFY1/chapchar-kut1.jpg'],
  }
};

const pageSections = [
    { id: "overview", title: "Overview", icon: BookOpen },
    { id: "traditions", title: "Rituals", icon: Sparkles },
    { id: "music", title: "Bamboo Dance", icon: Music },
];

export default function ChapcharKutPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <main className="py-12 md:py-20">
                <div className="container mx-auto px-6 max-w-6xl space-y-16">
                    
                    <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none animate-in fade-in duration-700">
                        <div className="flex flex-col lg:flex-row items-stretch">
                            <div className="lg:w-[45%] relative min-h-[400px]">
                                <Image 
                                    src="https://i.postimg.cc/G2NRzFY1/chapchar-kut1.jpg" 
                                    fill 
                                    className="object-cover" 
                                    alt="Chapchar Kut"
                                    data-ai-hint="mizo dance"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Harvest Festival</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Solar Cycle</Badge>
                                    </div>
                                    <h1 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter text-white leading-none">Chapchar <br /> Kut</h1>
                                    <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium">
                                        Mizoram's Spring Pulse. A jubilant thanksgiving for the clearing of forests and a collective prayer for the new season.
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
                                <div className="p-8 border-l-4 border-[#E8A33D] bg-[#E8A33D]/5 rounded-r-[32px] text-left">
                                    <h2 className="font-headline text-2xl font-bold mb-8 text-white">In This Article</h2>
                                    <ul className="space-y-6">
                                        {pageSections.map(section => (
                                            <li key={section.id}>
                                                <a href={`#${section.id}`} className="flex items-center gap-3 text-[#9AA1C0] hover:text-white transition-colors group">
                                                    <section.icon className="w-5 h-5 text-[#E8A33D] group-hover:scale-110 transition-transform" />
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
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">A Joyful Harvest</h2>
                                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium prose max-w-none">
                                    <p>Chapchar Kut is the most important festival of the Mizo people. It is celebrated after the completion of 'jhum' cultivation, marking a brief respite for farmers before sowing.</p>
                                    <p>It's a grand showcase of Mizo culture, where people of all ages dress in vibrant traditional attire to celebrate nature and community.</p>
                                </div>
                            </section>

                            <section id="traditions" className="scroll-mt-24 space-y-8">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Feasting and Pride</h2>
                                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium">
                                   <p>The festivities feature a grand community feast with traditional Mizo delicacies and exhibitions of indigenous handloom and bamboo work. It is a time for forgiveness and strengthening social bonds.</p>
                                </div>
                            </section>

                            <section id="music" className="scroll-mt-24 space-y-8">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Cheraw Dance</h2>
                                <div className="p-10 bg-white/5 border border-white/10 rounded-[32px] space-y-6">
                                    <h3 className="font-headline text-2xl font-bold text-[#4FD1C5]">Rhythm of the Bamboo</h3>
                                    <p className="text-[#9AA1C0] text-lg leading-relaxed font-medium">
                                        The main attraction is the 'Cheraw', or bamboo dance. Men tap bamboo staves in a rhythmic beat, while women in vibrant dresses gracefully step in and out of the moving grid. It is a breathtaking symbol of coordination and unity.
                                    </p>
                                </div>
                            </section>

                            <ShareButtons title="Chapchar Kut: Mizoram's Spring Pulse" />
                        </main>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
