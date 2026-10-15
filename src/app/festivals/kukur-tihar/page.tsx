import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { ShareButtons } from "@/components/ShareButtons";
import { RelatedContent, RelatedItem } from "@/components/RelatedContent";
import { BookOpen, Sparkles, MessageSquareQuote, ShieldCheck, ArrowRight, Heart } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Kukur Tihar: Nepal's Day of the Dogs | Utsavs",
  description: "A profound celebration of the bond between humans and canines. Explore the traditions of honoring dogs during Nepal's Tihar festival.",
};

const relatedContent: RelatedItem[] = [
    {
        slug: "festivals-that-celebrate-animals",
        title: "Festivals That Celebrate Animals",
        image: "https://i.postimg.cc/yYMqHNjd/animal-fest-blog.png",
        type: "Blog",
        link: "/blog/festivals-that-celebrate-animals",
        hint: "animal worship"
    },
    {
        slug: "diwali-regional-variations",
        title: "Diwali's Global Flavors",
        image: "https://i.postimg.cc/mg1bYqXc/Diwali-blog-same-fest.jpg",
        type: "Blog",
        link: "/blog/diwali-regional-variations",
        hint: "diwali collage"
    }
];

export default function KukurTiharPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans text-left">
            <Header />
            <main className="py-12 md:py-20">
                <div className="container mx-auto px-6 max-w-6xl space-y-16">
                    
                    <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none animate-in fade-in duration-700">
                        <div className="flex flex-col lg:flex-row items-stretch">
                            <div className="lg:w-[45%] relative min-h-[400px]">
                                <Image 
                                    src="https://i.postimg.cc/RCcT1Twd/kukur-tihar1.avif" 
                                    fill 
                                    className="object-cover" 
                                    alt="Kukur Tihar"
                                    data-ai-hint="dog worship"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Festival</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Lunisolar Cycle</Badge>
                                    </div>
                                    <h1 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter text-white leading-none">Kukur <br /> Tihar</h1>
                                    <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium">
                                        Nepal's Day of the Dogs. A profoundly heartwarming celebration of loyalty and the sacred bond between species.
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
                                <div className="p-8 border-l-4 border-[#E8A33D] bg-[#E8A33D]/5 rounded-r-[32px]">
                                    <h2 className="font-headline text-2xl font-bold mb-8 text-white">In This Article</h2>
                                    <ul className="space-y-6">
                                        <li>
                                            <a href="#overview" className="flex items-center gap-3 text-[#9AA1C0] hover:text-white transition-colors group">
                                                <BookOpen className="w-5 h-5 text-[#E8A33D] group-hover:scale-110 transition-transform" />
                                                <span className="font-bold uppercase tracking-widest text-[10px]">Overview</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#ritual" className="flex items-center gap-3 text-[#9AA1C0] hover:text-white transition-colors group">
                                                <Sparkles className="w-5 h-5 text-[#E8A33D] group-hover:scale-110 transition-transform" />
                                                <span className="font-bold uppercase tracking-widest text-[10px]">The Ritual</span>
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </aside>
                        <main className="md:col-span-8 lg:col-span-9 space-y-24">
                            <section id="overview" className="scroll-mt-24 space-y-8">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">A Celebration of Loyalty</h2>
                                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium prose max-w-none">
                                    <p>Kukur Tihar is celebrated on the second day of the five-day Tihar festival in Nepal. This unique day is dedicated entirely to dogs, recognizing their importance as loyal companions and guardians.</p>
                                    <p>Based on ancient Vedic myths where dogs serve as messengers of Yama, the god of death, the festival treats every dog—from pampered pets to street strays—as divine beings for a day.</p>
                                </div>
                            </section>

                            <section id="ritual" className="scroll-mt-24 space-y-12">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Garlands and Treats</h2>
                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="p-10 bg-white/5 border border-white/10 rounded-[32px] space-y-4">
                                        <Heart className="w-8 h-8 text-[#E94368]" />
                                        <h4 className="text-xl font-bold text-white uppercase tracking-tight">The Blessing</h4>
                                        <p className="text-sm text-[#9AA1C0] leading-relaxed">Dogs are adorned with marigold garlands and red tikas on their foreheads as a mark of respect and a divine blessing.</p>
                                    </div>
                                    <div className="p-10 bg-white/5 border border-white/10 rounded-[32px] space-y-4">
                                        <Sparkles className="w-8 h-8 text-[#4FD1C5]" />
                                        <h4 className="text-xl font-bold text-white uppercase tracking-tight">The Feast</h4>
                                        <p className="text-sm text-[#9AA1C0] leading-relaxed">Every dog is offered a grand meal of milk, meat, and treats, ensuring that no animal is left unhonored or hungry.</p>
                                    </div>
                                </div>
                            </section>

                            <ShareButtons title="Kukur Tihar: Nepal's Day of the Dogs" />
                            <RelatedContent items={relatedContent} />
                        </main>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
