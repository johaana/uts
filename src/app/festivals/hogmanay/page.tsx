import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Sparkles, MessageSquareQuote, ShieldCheck, ArrowRight } from "lucide-react";
import Image from "next/image";
import { ShareButtons } from "@/components/ShareButtons";
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Hogmanay: Scotland's Legendary New Year | Utsavs",
  description: "Experience the magic of Hogmanay. Learn about the Scottish tradition of first-footing, the Torchlight Procession, and the spirit of renewal.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/fLzRWWtx/Hogmanay-Scotland.webp', width: 1200, height: 800, alt: 'Hogmanay' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/fLzRWWtx/Hogmanay-Scotland.webp'],
  }
};

export default function HogmanayPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <main className="py-12 md:py-20">
                <div className="container mx-auto px-6 max-w-6xl space-y-16">
                    
                    <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none animate-in fade-in duration-700">
                        <div className="flex flex-col lg:flex-row items-stretch">
                            <div className="lg:w-[45%] relative min-h-[400px]">
                                <Image 
                                    src="https://i.postimg.cc/fLzRWWtx/Hogmanay-Scotland.webp" 
                                    fill 
                                    className="object-cover" 
                                    alt="Hogmanay"
                                    data-ai-hint="torchlight procession"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Festival</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Fixed Solar Cycle</Badge>
                                    </div>
                                    <h1 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter text-white leading-none">Hogmanay</h1>
                                    <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium">
                                        The Soul of Scotland. A legendary New Year's celebration marking the passage of time with fire, friendship, and ancient first-footing traditions.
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
                            <Card className="bg-[#171D3A] border-white/10 p-8 md:p-12 rounded-[40px] text-left">
                                <Tabs defaultValue="overview">
                                    <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 mb-10 h-auto bg-[#0F1428]">
                                        <TabsTrigger value="overview" className="py-3 text-[10px] uppercase font-bold tracking-widest"><BookOpen className="w-4 h-4 mr-2" />Overview</TabsTrigger>
                                        <TabsTrigger value="traditions" className="py-3 text-[10px] uppercase font-bold tracking-widest"><Sparkles className="w-4 h-4 mr-2" />Traditions</TabsTrigger>
                                        <TabsTrigger value="significance" className="py-3 text-[10px] uppercase font-bold tracking-widest"><MessageSquareQuote className="w-4 h-4 mr-2" />Significance</TabsTrigger>
                                    </TabsList>

                                    <TabsContent value="overview" className="space-y-8">
                                        <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">More Than Just a New Year's Eve</h2>
                                        <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium prose max-w-none">
                                            <p>Hogmanay is the Scottish word for the last day of the year and is synonymous with one of the world's most famous New Year celebrations. While many countries celebrate for a single night, Scotland's Hogmanay is a multi-day festival, often starting on December 30th and continuing into January 2nd. Its origins are believed to be a mix of Norse winter solstice rituals and Gaelic Samhain traditions.</p>
                                            <p>The celebrations in major cities like Edinburgh are legendary, featuring massive street parties, concerts, and spectacular fireworks displays. However, the festival is also rich in local customs and traditions that are observed in homes across the country, making it a deeply cultural experience.</p>
                                        </div>
                                    </TabsContent>
                                    
                                    <TabsContent value="traditions" className="space-y-8">
                                        <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">First-Footing and Fire Festivals</h2>
                                        <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium prose max-w-none">
                                           <p>A key tradition is <strong>'first-footing'</strong>, which starts immediately after midnight. The 'first-footer' is the first person to cross the threshold of a home in the new year. A tall, dark-haired man is considered the most lucky, and they traditionally bring symbolic gifts like coal, shortbread, salt, and whisky to bring good fortune to the house for the coming year.</p>
                                           <p>Fire is also a central element, symbolizing the purification and burning away of old spirits. This is seen in the magnificent <strong>Torchlight Procession</strong> in Edinburgh and various local fire festivals, like the Stonehaven Fireballs ceremony, where participants swing giant fireballs on chains.</p>
                                        </div>
                                    </TabsContent>

                                     <TabsContent value="significance" className="space-y-8">
                                        <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Community, Renewal, and "Auld Lang Syne"</h2>
                                        <div className="p-8 bg-white/5 border border-white/10 rounded-[32px] space-y-4">
                                            <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium">
                                                At the stroke of midnight, it's tradition for everyone to join hands and sing Robert Burns' "Auld Lang Syne." This poignant song about friendship and looking back on old times perfectly captures the spirit of Hogmanay. The festival is a powerful celebration of community, a time to bid farewell to the old year, and to welcome the new one with warmth, hope, and goodwill.
                                            </p>
                                        </div>
                                    </TabsContent>
                                </Tabs>
                                <div className="mt-12 pt-12 border-t border-white/5">
                                    <ShareButtons title="Hogmanay: Scotland's Legendary New Year" />
                                </div>
                            </Card>
                        </main>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
