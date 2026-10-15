import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Sparkles, MessageSquareQuote, ShieldCheck, ArrowRight, Ghost } from "lucide-react";
import Image from "next/image";
import { ShareButtons } from "@/components/ShareButtons";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Halloween: A Night of Spooks and Sweets | Utsavs",
  description: "From ancient Celtic roots to modern costume parties. Explore the traditions of Halloween and the spirit of community imagination.",
};

export default function HalloweenPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <main className="py-12 md:py-20">
                <div className="container mx-auto px-6 max-w-6xl space-y-16">
                    
                    <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none animate-in fade-in duration-700">
                        <div className="flex flex-col lg:flex-row items-stretch">
                            <div className="lg:w-[45%] relative min-h-[400px]">
                                <Image 
                                    src="https://i.postimg.cc/T2pSDM6G/halloween.jpg" 
                                    fill 
                                    className="object-cover" 
                                    alt="Halloween"
                                    data-ai-hint="jack-o-lantern"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Festival</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Fixed Solar Cycle</Badge>
                                    </div>
                                    <h1 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter text-white leading-none">Halloween</h1>
                                    <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium">
                                        A Night of Imagination. A vibrant modern celebration rooted in ancient Celtic traditions, where community spirit and playful frights converge.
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
                                                <span className="font-bold uppercase tracking-widest text-[10px]">History</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#traditions" className="flex items-center gap-3 text-[#9AA1C0] hover:text-white transition-colors group">
                                                <Sparkles className="w-5 h-5 text-[#E8A33D] group-hover:scale-110 transition-transform" />
                                                <span className="font-bold uppercase tracking-widest text-[10px]">Traditions</span>
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </aside>
                        <main className="md:col-span-8 lg:col-span-9 space-y-24">
                            <section id="overview" className="scroll-mt-24 space-y-8">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">From Ancient Celts to Modern Scares</h2>
                                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium prose max-w-none">
                                    <p>Halloween, celebrated on October 31st, is a holiday steeped in ancient traditions. Its origins trace back to the Celtic festival of Samhain, when bonfires were lit and costumes worn to ward off ghosts. The Celts believed that on this night, the boundary between the worlds of the living and the dead became blurred.</p>
                                    <p>Today, it has evolved into a primarily secular, community-based event characterized by costumes, trick-or-treating, and festive gatherings that celebrate the transition into winter.</p>
                                </div>
                            </section>

                            <section id="traditions" className="scroll-mt-24 space-y-12">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Night of Revelry</h2>
                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="p-8 bg-white/5 border border-white/10 rounded-[32px] space-y-4">
                                        <Ghost className="w-8 h-8 text-[#4FD1C5]" />
                                        <h4 className="text-xl font-bold text-white uppercase tracking-tight">Trick or Treat</h4>
                                        <p className="text-sm text-[#9AA1C0] leading-relaxed">Children in costume travel from house to house, a ritual that strengthens neighborhood bonds through a shared spirit of fun.</p>
                                    </div>
                                    <div className="p-8 bg-white/5 border border-white/10 rounded-[32px] space-y-4">
                                        <Sparkles className="w-8 h-8 text-[#E8A33D]" />
                                        <h4 className="text-xl font-bold text-white uppercase tracking-tight">Jack-o'-lanterns</h4>
                                        <p className="text-sm text-[#9AA1C0] leading-relaxed">The iconic carving of pumpkins into spooky faces, lit from within to illuminate the autumn dusk.</p>
                                    </div>
                                </div>
                            </section>

                            <ShareButtons title="Halloween: A Night of Spooks and Sweets" />
                        </main>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
