import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Utensils, Sparkles, MessageSquareQuote, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { ShareButtons } from "@/components/ShareButtons";
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Chhath Puja: The Vedic Sun Festival | Utsavs",
  description: "Explore Chhath Puja, the ancient solar festival of gratitude and devotion. Learn about the four days of rituals and the worship of Surya.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/KYmDZCCg/chath-puja-festival1.webp', width: 1200, height: 800, alt: 'Chhath Puja' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/KYmDZCCg/chath-puja-festival1.webp'],
  }
};

const pageSections = [
    { id: "overview", title: "Overview", icon: BookOpen },
    { id: "traditions", title: "Traditions", icon: Sparkles },
    { id: "recipes", title: "Sacred Offerings", icon: Utensils },
];

export default function ChhathPujaPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <main className="py-12 md:py-20">
                <div className="container mx-auto px-6 max-w-6xl space-y-16">
                    
                    <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none animate-in fade-in duration-700">
                        <div className="flex flex-col lg:flex-row items-stretch">
                            <div className="lg:w-[45%] relative min-h-[400px]">
                                <Image 
                                    src="https://i.postimg.cc/KYmDZCCg/chath-puja-festival1.webp" 
                                    fill 
                                    className="object-cover" 
                                    alt="Chhath Puja"
                                    data-ai-hint="sun worship"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Vedic Festival</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Solar Cycle</Badge>
                                    </div>
                                    <h1 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter text-white leading-none">Chhath <br /> Puja</h1>
                                    <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium">
                                        Grateful Solar Worship. An elemental celebration of the sun as the primordial source of life, energy, and renewal.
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
                                <div className="p-8 border-l-4 border-[#E8A33D] bg-[#E8A33D]/5 rounded-r-[32px] text-left">
                                    <h2 className="font-headline text-2xl font-bold mb-8 text-white">In This Article</h2>
                                    <ul className="space-y-6">
                                        {pageSections.map(section => (
                                            <li key={section.id}>
                                                <a href={`#${section.id}`} className="flex items-center gap-3 text-[#9AA1C0] hover:text-white transition-colors group">
                                                    <section.icon className="w-5 h-5 text-[#E8A33D] group-hover:scale-110 transition-transform" />
                                                    <span className="font-bold uppercase tracking-widest text-[10px]">{section.title}</span>
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </aside>
                        <main className="md:col-span-8 lg:col-span-9 space-y-24">
                            <section id="overview" className="scroll-mt-24 space-y-8">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Elemental Spirit</h2>
                                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium prose max-w-none">
                                    <p>Chhath Puja is a profound festival dedicated to Surya, the Sun God, and his sister Chhathi Maiya. It is an elemental celebration of nature, honoring the sun as the source of all life.</p>
                                    <p>Rooted in Vedic antiquity, it is observed with immense discipline, primarily in Bihar and Jharkhand. 'Vratis' undertake a grueling 36-hour fast, abstaining from water as a display of pure devotion.</p>
                                </div>
                            </section>

                            <section id="traditions" className="scroll-mt-24 space-y-8">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Four Days</h2>
                                <div className="grid gap-6">
                                    {[
                                        { title: "Nahay Khay", text: "The beginning of the fast with a holy dip and a simple sattvic meal." },
                                        { title: "Kharna", text: "A day-long fast broken after sunset with jaggery rice kheer." },
                                        { title: "Sandhya Arghya", text: "Offerings made to the setting sun on the banks of a river or lake." },
                                        { title: "Usha Arghya", text: "The final offering to the rising sun, marking the successful completion of the fast." }
                                    ].map((day, idx) => (
                                        <div key={idx} className="p-8 bg-white/5 border border-white/10 rounded-2xl">
                                            <h4 className="font-bold text-xl text-white mb-2">{day.title}</h4>
                                            <p className="text-sm text-[#9AA1C0] font-medium">{day.text}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section id="recipes" className="scroll-mt-24 space-y-8">
                                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Sacred Flavors</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {["Thekua", "Rasia Kheer", "Kaddu Bhaat"].map(recipe => (
                                        <Link href={`/recipes/${recipe.toLowerCase().replace(' ', '-')}`} key={recipe}>
                                            <Card className="bg-[#171D3A] border-white/5 hover:border-[#E8A33D]/40 transition-all shadow-lg">
                                                <CardContent className="p-10 flex items-center justify-center min-h-[120px]">
                                                    <h3 className="font-headline text-xl font-bold text-center text-white">{recipe}</h3>
                                                </CardContent>
                                            </Card>
                                        </Link>
                                    ))}
                                </div>
                            </section>

                            <ShareButtons title="Chhath Puja: The Vedic Sun Festival" />
                        </main>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
