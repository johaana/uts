import type { Metadata } from 'next';
import { GaneshChaturthiPageContent } from './GaneshChaturthiPageContent';
import { Card, CardContent } from '@/components/ui/card';
import { ShareButtons } from '@/components/ShareButtons';
import { RelatedContent, RelatedItem } from "@/components/RelatedContent";
import { Sparkles, ShieldCheck, ArrowRight, BookOpen } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import Image from 'next/image';
import placeholderImages from '@/app/lib/placeholder-images.json';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: "Ganesh Chaturthi: Celebrating the Lord of Beginnings | Utsavs",
  description: "Learn about Ganesh Chaturthi, the vibrant celebration of Lord Ganesha's birth. Explore the rituals of Sthapana and Visarjan, and the deep cultural significance of the Elephant God.",
};

const relatedContent: RelatedItem[] = [
    {
        slug: "eco-friendly-ganesh-chaturthi-guide",
        title: "The 5-Step Guide to a 100% Eco-Friendly Ganesh Chaturthi",
        image: "https://i.postimg.cc/YqXk9YD2/eco-ganesh-1.jpg",
        type: "Blog",
        link: "/blog/eco-friendly-ganesh-chaturthi-guide",
        hint: "eco-friendly ganesha"
    },
    {
        slug: "modak",
        title: "Modak: The Story Behind the Sacred Dumpling",
        image: "https://i.postimg.cc/ZYv7DzmT/ukadiche-modak-recipe.jpg",
        type: "Recipe",
        link: "/recipes/modak",
        hint: "steamed dumplings"
    },
    {
        slug: "anant-chaturdashi",
        title: "Anant Chaturdashi",
        image: "https://i.postimg.cc/RVSjWnhp/anant-chaturdashi.jpg",
        type: "Festival",
        link: "/festivals/anant-chaturdashi",
        hint: "ganesh visarjan"
    }
];

export default function GaneshChaturthiPage() {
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
                                    src={placeholderImages.ganeshChaturthi.url} 
                                    fill 
                                    className="object-cover" 
                                    alt="Ganesh Chaturthi"
                                    data-ai-hint="ganesha idol"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Spectacle</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Lunisolar Cycle</Badge>
                                    </div>
                                    <h1 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter text-white leading-none">Ganesh <br /> Chaturthi</h1>
                                    <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium">
                                        Celebrating the birth of Lord Ganesha, the remover of obstacles. A spectacular ten-day festival of devotion, art, and community.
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
                                <GaneshChaturthiPageContent isSideNav={true} />
                            </div>
                        </aside>
                        <main className="md:col-span-8 lg:col-span-9">
                            <GaneshChaturthiPageContent isContent={true} />
                            <ShareButtons title="Ganesh Chaturthi: Lord of Beginnings" />
                            <RelatedContent items={relatedContent} />
                        </main>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
