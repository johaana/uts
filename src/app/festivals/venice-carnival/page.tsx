import type { Metadata } from 'next';
import { VeniceCarnivalPageContent } from './VeniceCarnivalPageContent';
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
  title: "Venice Carnival: A World of Masks and Mystery | Utsavs",
  description: "Experience the enchantment of the Venice Carnival. Learn about the history of Venetian masks, grand balls, and the elegant spirit of the floating city.",
};

const relatedContent: RelatedItem[] = [
    {
        slug: "carnival",
        title: "Rio Carnival Guide",
        image: "https://i.postimg.cc/0r1MZd3v/Carnival.jpg",
        type: "Festival",
        link: "/festivals/carnival",
        hint: "brazil carnival"
    },
    {
        slug: "goa-carnival",
        title: "Goa Carnival",
        image: "https://i.postimg.cc/4xZYzGsQ/Goa-Carnival.jpg",
        type: "Festival",
        link: "/festivals/goa-carnival",
        hint: "carnival parade float"
    }
];

export default function VeniceCarnivalPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <main className="py-12 md:py-20">
                <div className="container mx-auto px-6 max-w-6xl space-y-16">
                    
                    <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none animate-in fade-in duration-700">
                        <div className="flex flex-col lg:flex-row items-stretch">
                            <div className="lg:w-[45%] relative min-h-[400px]">
                                <Image 
                                    src="https://i.postimg.cc/QCVN56qC/Venice-Carnival-Italy.jpg" 
                                    fill 
                                    className="object-cover" 
                                    alt="Venice Carnival"
                                    data-ai-hint="venetian masks"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Festival</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Lent Climax</Badge>
                                    </div>
                                    <h1 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter text-white leading-none">Venice <br /> Carnival</h1>
                                    <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium">
                                        A World of Masks and Mystery. Step into an elegant, mysterious past where anonymity allows for absolute creative freedom.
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
                        <main className="md:col-span-12">
                            <article className="prose max-w-none">
                                <VeniceCarnivalPageContent />
                            </article>
                            <ShareButtons title="Venice Carnival: A World of Masks and Mystery" />
                            <RelatedContent items={relatedContent} />
                        </main>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
