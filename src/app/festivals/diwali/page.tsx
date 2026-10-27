import type { Metadata } from 'next';
import { DiwaliPageContent } from './DiwaliPageContent';
import { Card } from '@/components/ui/card';
import { ShareButtons } from '@/components/ShareButtons';
import { RelatedContent, RelatedItem } from "@/components/RelatedContent";
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import Image from 'next/image';
import placeholderImages from '@/app/lib/placeholder-images.json';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { getSource } from '@/lib/operational/source';

export async function generateMetadata(): Promise<Metadata> {
  const engine = getSource();
  const records = await engine.getRecords();
  const diwali = records.find(r => r.canonical_event_id === 'IN_DIWALI_LAKSHMI_PUJA');
  
  const title = diwali ? `Diwali 2026: Confirmed Date & Ritual Guide | Utsavs` : "Diwali: The Festival of Lights | Global Cultural Intelligence";
  const description = diwali?.consequences?.implication || "Explore the cultural and spiritual significance of Diwali. Understand the traditions of the Festival of Lights, from Lakshmi Puja to the triumph of light over darkness.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: 'https://i.postimg.cc/TYs5B2K4/lakshmi_puja.webp', width: 1200, height: 800, alt: 'Diwali' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['https://i.postimg.cc/TYs5B2K4/lakshmi_puja.webp'],
    }
  };
}

const relatedContent: RelatedItem[] = [
    {
        slug: "diwali-regional-variations",
        title: "How Diwali is Celebrated Across India",
        image: "https://i.postimg.cc/mg1bYqXc/Diwali-blog-same-fest.jpg",
        type: "Blog",
        link: "/blog/diwali-regional-variations",
        hint: "diwali collage"
    },
    {
        slug: "significance-of-diyas-in-diwali",
        title: "The Significance of Diyas",
        image: "https://i.postimg.cc/brM9vjDZ/Diya-diwali.webp",
        type: "Blog",
        link: "/blog/significance-of-diyas-in-diwali",
        hint: "diwali lamps"
    },
    {
        slug: "raksha-bandhan",
        title: "Raksha Bandhan",
        image: "https://i.postimg.cc/9MXxXQhY/Raksha-Bandhan.jpg",
        type: "Festival",
        link: "/festivals/raksha-bandhan",
        hint: "rakhi thread"
    }
];

export default function DiwaliPage() {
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
                                    src={placeholderImages.diwali.url} 
                                    fill 
                                    className="object-cover" 
                                    alt="Diwali Celebration"
                                    data-ai-hint="lakshmi ganesh puja"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">National Holiday</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Lunisolar Cycle</Badge>
                                    </div>
                                    <h1 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter text-white leading-none">Diwali</h1>
                                    <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium">
                                        The Festival of Lights. A luminous celebration of the universal triumph of light over darkness and knowledge over ignorance.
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
                                <DiwaliPageContent isSideNav={true} />
                            </div>
                        </aside>
                        <main className="md:col-span-8 lg:col-span-9">
                            <DiwaliPageContent isContent={true} />
                            <ShareButtons title="Diwali: The Festival of Lights" />
                            <RelatedContent items={relatedContent} />
                        </main>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
