import type { Metadata } from 'next';
import { OnamPageContent } from './OnamPageContent';
import { Card } from '@/components/ui/card';
import { ShareButtons } from '@/components/ShareButtons';
import { RelatedContent, RelatedItem } from "@/components/RelatedContent";
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import Image from 'next/image';
import placeholderImages from '@/app/lib/placeholder-images.json';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { getSource } from '@/lib/operational/source';

export async function generateMetadata(): Promise<Metadata> {
  const engine = getSource();
  const records = await engine.getRecords();
  const onam = records.find(r => r.canonical_event_id === 'IN_ONAM');
  
  const title = onam ? `Onam 2026: Confirmed Date & Sadya Guide | Utsavs` : "Onam: Kerala's Spirit & Harvest Festival | Utsavs";
  const description = onam?.consequences?.implication || "Experience the vibrant heart of Kerala. Learn about the homecoming of King Mahabali, the grand Onasadya feast, and the iconic Pookalam floral carpets.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: 'https://i.postimg.cc/0564g0S7/nandu-menon-h-GHldb-Cg-YDA-unsplash.jpg', width: 1200, height: 800, alt: 'Onam' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['https://i.postimg.cc/0564g0S7/nandu-menon-h-GHldb-Cg-YDA-unsplash.jpg'],
    }
  };
}

const relatedContent: RelatedItem[] = [
    {
        slug: "onam-sadya-a-feast-for-the-senses",
        title: "Onam Sadya: A Feast for the Senses",
        image: "https://i.postimg.cc/0564g0S7/nandu-menon-h-GHldb-Cg-YDA-unsplash.jpg",
        type: "Blog",
        link: "/blog/onam-sadya-a-feast-for-the-senses",
        hint: "onam feast"
    },
    {
        slug: "avial",
        title: "Avial Recipe",
        image: "https://i.postimg.cc/MpJpjw6X/Aviyal.webp",
        type: "Recipe",
        link: "/recipes/avial",
        hint: "vegetable stew"
    },
    {
        slug: "snake-boat-race",
        title: "Snake Boat Race (Vallam Kali)",
        image: "https://i.postimg.cc/9M9QY7Cj/vallam-kali.jpg",
        type: "Festival",
        link: "/festivals/snake-boat-race",
        hint: "snake boat race"
    }
];

export default function OnamPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <main className="py-12 md:py-20">
                <div className="container mx-auto px-6 max-w-6xl space-y-16">
                    
                    {/* EDITORIAL HEADER CARD */}
                    <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none animate-in fade-in duration-700">
                        <div className="flex flex-col lg:flex-row items-stretch">
                            <div className="lg:w-[45%] relative min-h-[400px]">
                                <Image 
                                    src={placeholderImages.onam.url} 
                                    fill 
                                    className="object-cover" 
                                    alt="Onam Celebration"
                                    data-ai-hint="onam feast"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Harvest Festival</Badge>
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Lunar Cycle</Badge>
                                    </div>
                                    <h1 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter text-white leading-none">Onam</h1>
                                    <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium">
                                        The soul of Kerala. A vibrant celebration of unity, marking the annual homecoming of the beloved, mythical King Mahabali.
                                    </p>
                                </div>
                                
                                <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <ShieldCheck className="w-5 h-5 text-[#4FD1C5]" />
                                        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#4FD1C5]">Verified Source Records</span>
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
                                <OnamPageContent isSideNav={true} />
                            </div>
                        </aside>
                        <main className="md:col-span-8 lg:col-span-9">
                            <OnamPageContent isContent={true} />
                            <ShareButtons title="Onam: Kerala's Harvest Spirit" />
                            <RelatedContent items={relatedContent} />
                        </main>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
