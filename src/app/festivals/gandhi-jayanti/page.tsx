import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Sparkles, MessageSquareQuote, ShieldCheck, ArrowRight } from "lucide-react";
import Image from "next/image";
import { ShareButtons } from "@/components/ShareButtons";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Gandhi Jayanti: The Legacy of Non-Violence | Utsavs",
  description: "Explore the life and philosophy of Mahatma Gandhi. A national day of remembrance and a global celebration of peace and truth.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/bJ1Ktx1W/gandhi-jayanti.webp', width: 1200, height: 800, alt: 'Mahatma Gandhi' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/bJ1Ktx1W/gandhi-jayanti.webp'],
  }
};

export default function GandhiJayantiPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <main className="py-12 md:py-20">
                <div className="container mx-auto px-6 max-w-6xl space-y-16">
                    
                    <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none animate-in fade-in duration-700">
                        <div className="flex flex-col lg:flex-row items-stretch">
                            <div className="lg:w-[45%] relative min-h-[400px]">
                                <Image 
                                    src="https://i.postimg.cc/bJ1Ktx1W/gandhi-jayanti.webp" 
                                    fill 
                                    className="object-cover" 
                                    alt="Mahatma Gandhi"
                                    data-ai-hint="mahatma gandhi"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">National Holiday</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Fixed Solar Cycle</Badge>
                                    </div>
                                    <h1 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter text-white leading-none">Gandhi <br /> Jayanti</h1>
                                    <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium">
                                        The Father of the Nation. A solemn tribute to Mahatma Gandhi's life, his revolutionary philosophy of Satyagraha, and his enduring message of peace.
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
                                                <span className="font-bold uppercase tracking-widest text-[10px]">Observances</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#philosophy" className="flex items-center gap-3 text-[#9AA1C0] hover:text-white transition-colors group">
                                                <MessageSquareQuote className="w-5 h-5 text-[#E8A33D] group-hover:scale-110 transition-transform" />
                                                <span className="font-bold uppercase tracking-widest text-[10px]">Philosophy</span>
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </aside>
                        <main className="md:col-span-8 lg:col-span-9 space-y-24">
                            <section id="overview" className="scroll-mt-24 space-y-8">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">A Tribute to the Mahatma</h2>
                                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium prose max-w-none">
                                    <p>Gandhi Jayanti, celebrated annually on October 2nd, marks the birth anniversary of Mohandas Karamchand Gandhi. Lovingly known as Mahatma Gandhi, he is revered as the 'Father of the Nation' in India. This day is not just a commemoration of a great leader's birth but a celebration of his life, his philosophy, and his enduring legacy.</p>
                                    <p>In a testament to the global impact of his ideals, the United Nations has also declared this date as the International Day of Non-Violence, honoring Gandhi's lifelong struggle for freedom through peaceful means.</p>
                                </div>
                            </section>

                            <section id="traditions" className="scroll-mt-24 space-y-8">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">A Day of Prayer and Reflection</h2>
                                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium prose max-w-none">
                                   <p>Gandhi Jayanti is observed with solemnity and quiet respect. The main ceremony takes place at Raj Ghat in New Delhi, where the President and Prime Minister of India offer prayers. Across the country, the day is marked by prayer meetings, commemorative ceremonies, and cultural events. His favorite devotional song, "Raghupati Raghava Raja Ram," is often sung at these gatherings, evoking a sense of peace and unity.</p>
                                </div>
                            </section>

                            <section id="philosophy" className="scroll-mt-24 space-y-12">
                                <h2 className="font-headline text-3xl font-bold text-white">The Ideals of Truth</h2>
                                <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                                    <p className="text-xl font-serif italic text-white/90 leading-relaxed mb-6">
                                        "Satyagraha: Insistence on Truth."
                                    </p>
                                    <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium">
                                        At the core of Gandhi's philosophy was Satyagraha—a revolutionary form of non-violent resistance. It sought to convert the opponent not through physical force, but through moral strength and an unwavering commitment to truth.
                                    </p>
                                </Card>
                            </section>

                            <ShareButtons title="Gandhi Jayanti: The Legacy of Non-Violence" />
                        </main>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
