import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Sparkles, ShieldCheck, ArrowRight } from "lucide-react";
import Image from "next/image";
import { ShareButtons } from "@/components/ShareButtons";
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/product-data";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Buddha Purnima: Celebrating the Life of the Enlightened One | Utsavs",
  description: "Explore the most sacred day for Buddhists. Commemorate the birth, enlightenment, and passing of Lord Buddha.",
};

const pageSections = [
    { id: "overview", title: "Overview", icon: BookOpen },
    { id: "traditions", title: "Observances", icon: Sparkles },
];

export default function BuddhaPurnimaPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <main className="py-12 md:py-20">
                <div className="container mx-auto px-6 max-w-6xl space-y-16">
                    
                    <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none animate-in fade-in duration-700">
                        <div className="flex flex-col lg:flex-row items-stretch">
                            <div className="lg:w-[45%] relative min-h-[400px]">
                                <Image 
                                    src="https://i.postimg.cc/L438TyHZ/buddha-purnima.webp" 
                                    fill 
                                    className="object-cover" 
                                    alt="Buddha Purnima"
                                    data-ai-hint="buddha statue"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Religious Festival</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Lunisolar Cycle</Badge>
                                    </div>
                                    <h1 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter text-white leading-none">Buddha <br /> Purnima</h1>
                                    <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium">
                                        Celebrating the Enlightened One. A thrice-blessed day commemorating the birth, enlightenment, and passing of Siddhartha Gautama.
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
                            <section id="overview" className="scroll-mt-24 space-y-12">
                                 <div className="flex flex-col md:flex-row gap-12 items-center">
                                    <div className="md:w-2/3 space-y-8">
                                        <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Birth, Enlightenment, and Nirvana</h2>
                                        <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium">
                                            <p>Buddha Purnima, or Vesak, is the most sacred day for Buddhists. It commemorates three significant events that all occurred on the full moon day: Buddha's birth in Lumbini, his enlightenment in Bodh Gaya, and his passing in Kushinagar.</p>
                                            <p>This "thrice-blessed" day is a time for peace and compassion, reflecting on the teachings of the Four Noble Truths and the Eightfold Path.</p>
                                        </div>
                                    </div>
                                    <div className="md:w-1/3">
                                        <Image src="https://i.postimg.cc/yxj68NfT/Buddha-Purnima.png" alt="Siddhartha Gautama" width={400} height={400} className="rounded-[32px] shadow-2xl w-full grayscale-[20%] hover:grayscale-0 transition-all" data-ai-hint="buddha illustration"/>
                                    </div>
                                </div>
                            </section>
                            
                            <section id="traditions" className="scroll-mt-24 space-y-12">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">A Day of Peace</h2>
                                <div className="space-y-8 text-[#9AA1C0] text-lg leading-relaxed font-medium">
                                   <p>Devotees visit temples to listen to sermons and meditate. Homes are cleaned and decorated, and many wear white to symbolize purity. Acts of charity, such as giving food and clothes to the poor, embody the Buddha's teachings of kindness towards all living beings.</p>
                                   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-8">
                                        <ProductCard product={products.signamioDhoopStand} />
                                        <ProductCard product={products.sandalwoodHavanCups} />
                                        <ProductCard product={products.handicraftsParadiseChowki} />
                                    </div>
                                </div>
                            </section>

                            <ShareButtons title="Buddha Purnima: Celebrating the Life of the Enlightened One" />
                        </main>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
