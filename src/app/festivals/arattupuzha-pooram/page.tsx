import type { Metadata } from 'next';
import { ArattupuzhaPooramPageContent } from "./ArattupuzhaPooramPageContent";
import { Card } from '@/components/ui/card';
import { ShareButtons } from '@/components/ShareButtons';
import { RelatedContent, RelatedItem } from "@/components/RelatedContent";
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: "Arattupuzha Pooram: The Assembly of Gods | Utsavs",
  description: "Experience the oldest and most magnificent temple festival in Kerala. Learn about the divine assembly of 108 deities at Arattupuzha.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/sx9mBPzh/arattupuzha-pooram.webp', width: 1200, height: 800, alt: 'Arattupuzha Pooram' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/sx9mBPzh/arattupuzha-pooram.webp'],
  }
};

const relatedContent: RelatedItem[] = [
    {
        slug: "thrissur-pooram",
        title: "Thrissur Pooram",
        image: "https://i.postimg.cc/QCHNCm16/thrissur-pooram.avif",
        type: "Festival",
        link: "/festivals/thrissur-pooram",
        hint: "kerala temple festival"
    },
    {
        slug: "theyyam",
        title: "Theyyam",
        image: "https://i.postimg.cc/HW7r9WfV/Theyyam.jpg",
        type: "Festival",
        link: "/festivals/theyyam",
        hint: "theyyam dancer"
    }
];

export default function ArattupuzhaPooramPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <main className="py-12 md:py-20">
                <div className="container mx-auto px-6 max-w-6xl space-y-16">
                    
                    <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none animate-in fade-in duration-700">
                        <div className="flex flex-col lg:flex-row items-stretch">
                            <div className="lg:w-[45%] relative min-h-[400px]">
                                <Image 
                                    src="https://i.postimg.cc/sx9mBPzh/arattupuzha-pooram.webp" 
                                    fill 
                                    className="object-cover" 
                                    alt="Arattupuzha Pooram"
                                    data-ai-hint="kerala temple festival"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Spectacle</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Solar Transition</Badge>
                                    </div>
                                    <h1 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter text-white leading-none">Arattupuzha <br /> Pooram</h1>
                                    <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium">
                                        The Mother of all Poorams. An ancient, 1,400-year-old assembly of 108 deities in the heart of Kerala.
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
                                <ArattupuzhaPooramPageContent />
                            </div>
                        </aside>
                        <main className="md:col-span-8 lg:col-span-9">
                            <ArattupuzhaPooramPageContent isContent={true} />
                            <ShareButtons title="Arattupuzha Pooram: The Assembly of Gods" />
                            <RelatedContent items={relatedContent} />
                        </main>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
