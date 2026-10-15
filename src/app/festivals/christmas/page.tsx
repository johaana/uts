import type { Metadata } from 'next';
import { ChristmasPageContent } from './ChristmasPageContent';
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
  title: "Christmas: A Global Celebration of Peace & Joy | Utsavs",
  description: "Explore the cultural and spiritual significance of Christmas. From the story of the Nativity to global traditions of gifting and feasting.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/rpDTKRn2/Christmas.webp', width: 1200, height: 800, alt: 'Christmas' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/rpDTKRn2/Christmas.webp'],
  }
};

const relatedContent: RelatedItem[] = [
    {
        slug: "christmas-eve",
        title: "Christmas Eve",
        image: "https://i.postimg.cc/Gpnmy6SQ/christmas-eve.jpg",
        type: "Festival",
        link: "/festivals/christmas-eve",
        hint: "christmas church"
    },
    {
        slug: "christmas-cake",
        title: "Traditional Christmas Cake",
        image: "https://i.postimg.cc/rFWd0JRW/christmas-cake.jpg",
        type: "Recipe",
        link: "/recipes/christmas-cake",
        hint: "fruit cake"
    }
];

export default function ChristmasPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <main className="py-12 md:py-20">
                <div className="container mx-auto px-6 max-w-6xl space-y-16">
                    
                    <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none animate-in fade-in duration-700">
                        <div className="flex flex-col lg:flex-row items-stretch">
                            <div className="lg:w-[45%] relative min-h-[400px]">
                                <Image 
                                    src="https://i.postimg.cc/rpDTKRn2/Christmas.webp" 
                                    fill 
                                    className="object-cover" 
                                    alt="Christmas"
                                    data-ai-hint="christmas decor"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Religious Festival</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Fixed Solar Cycle</Badge>
                                    </div>
                                    <h1 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter text-white leading-none">Christmas</h1>
                                    <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium">
                                        Celebrating the birth of Jesus Christ. A global message of peace, goodwill, and unconditional love that transcends boundaries.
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
                                <ChristmasPageContent isSideNav={true} />
                            </div>
                        </aside>
                        <main className="md:col-span-8 lg:col-span-9">
                            <ChristmasPageContent isContent={true} />
                            <ShareButtons title="Christmas: A Global Celebration of Peace & Joy" />
                            <RelatedContent items={relatedContent} />
                        </main>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
