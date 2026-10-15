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
  title: "Harbin Ice and Snow Festival: A Winter Wonderland | Utsavs",
  description: "Experience the world's largest ice and snow festival in Harbin, China. Explore the spectacular illuminated ice sculptures and winter art.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/Xvs535ZK/Harbin-Ice-and-Snow-Festival.webp', width: 1200, height: 800, alt: 'Harbin Ice Festival' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/Xvs535ZK/Harbin-Ice-and-Snow-Festival.webp'],
  }
};

export default function HarbinIceFestivalPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <main className="py-12 md:py-20">
                <div className="container mx-auto px-6 max-w-6xl space-y-16">
                    
                    <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none animate-in fade-in duration-700">
                        <div className="flex flex-col lg:flex-row items-stretch">
                            <div className="lg:w-[45%] relative min-h-[400px]">
                                <Image 
                                    src="https://i.postimg.cc/Xvs535ZK/Harbin-Ice-and-Snow-Festival.webp" 
                                    fill 
                                    className="object-cover" 
                                    alt="Harbin Ice Festival"
                                    data-ai-hint="ice sculptures"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Festival</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Fixed Cycle</Badge>
                                    </div>
                                    <h1 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter text-white leading-none">Harbin <br /> Ice Festival</h1>
                                    <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium">
                                        A Winter Wonderland. The world's largest ice and snow festival, transforming Harbin into a breathtaking, glowing city of art.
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
                                        <TabsTrigger value="traditions" className="py-3 text-[10px] uppercase font-bold tracking-widest"><Sparkles className="w-4 h-4 mr-2" />Attractions</TabsTrigger>
                                        <TabsTrigger value="significance" className="py-3 text-[10px] uppercase font-bold tracking-widest"><MessageSquareQuote className="w-4 h-4 mr-2" />Significance</TabsTrigger>
                                    </TabsList>

                                    <TabsContent value="overview" className="space-y-8">
                                        <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The World's Largest Ice City</h2>
                                        <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium prose max-w-none">
                                            <p>The Harbin International Ice and Snow Festival, held in Harbin, China, is the largest and most spectacular festival of its kind in the world. Officially starting in early January and lasting for over a month, this festival transforms the city into a breathtaking, frozen wonderland. Harbin, located in Northeast China, experiences frigid Siberian winters, creating the perfect conditions for carving intricate sculptures from ice and snow.</p>
                                            <p>The festival showcases the incredible artistry of sculptors from around the world. They create everything from massive, life-sized buildings and monuments to delicate, intricate sculptures of animals and mythical figures. At night, the sculptures are illuminated with multi-colored lights, turning the entire area into a magical, glowing city that attracts millions of visitors each year.</p>
                                        </div>
                                    </TabsContent>
                                    
                                    <TabsContent value="traditions" className="space-y-8">
                                        <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Two Main Exhibition Areas</h2>
                                        <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium prose max-w-none">
                                           <p>The festival is primarily held in two main areas. The 'Ice and Snow World' is a massive park featuring gigantic ice buildings, replicas of famous landmarks, and ice slides, all carved from blocks of ice taken from the nearby Songhua River. At night, this area becomes a vibrant, neon-lit ice city.</p>
                                           <p>The second area, 'Sun Island', is a recreational park that hosts the Snow Sculpture Art Expo. Here, the focus is on enormous and incredibly detailed sculptures made purely from snow. Beyond the sculptures, the festival also includes activities like ice skating, ice sailing, and even winter swimming in the frozen river, showcasing a celebration of winter sports and culture.</p>
                                        </div>
                                    </TabsContent>

                                     <TabsContent value="significance" className="space-y-8">
                                        <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">A Celebration of Winter and Art</h2>
                                        <div className="p-8 bg-white/5 border border-white/10 rounded-[32px] space-y-4">
                                            <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium">
                                                The Harbin Ice and Snow Festival has grown from a local tradition into a major international event. It is a testament to human creativity and artistry, showing how the harshness of winter can be transformed into something of immense beauty and wonder. The festival is a major driver of tourism and has placed Harbin on the world map as a premier winter destination. It is a celebration of art, culture, and the unique beauty of the winter season.
                                            </p>
                                        </div>
                                    </TabsContent>
                                </Tabs>
                                <div className="mt-12 pt-12 border-t border-white/5">
                                    <ShareButtons title="Harbin Ice and Snow Festival" />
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
