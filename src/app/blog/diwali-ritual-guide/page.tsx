import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Sparkles, Lightbulb, Gift } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ShareButtons } from "@/components/ShareButtons";
import { RelatedContent, RelatedItem } from "@/components/RelatedContent";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/product-data";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Diwali Ritual & Muhurat Guide | Utsavs",
  description: "Your ultimate guide to Diwali! Find auspicious Lakshmi Puja timings, step-by-step puja vidhi, and stunning decoration ideas.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/TYs5B2K4/lakshmi_puja.webp', width: 1200, height: 800, alt: 'Diwali Rituals' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/TYs5B2K4/lakshmi_puja.webp'],
  }
};

const post = { 
    title: "Diwali Rituals: Your Comprehensive Guide to Lakshmi Puja and Decor", 
    image: "https://i.postimg.cc/TYs5B2K4/lakshmi_puja.webp",
    excerpt: "Understand the core rituals of the Festival of Lights. From the auspicious Lakshmi Puja sequence to creative home decoration ideas."
};

const relatedContent: RelatedItem[] = [
    {
        slug: "diwali",
        title: "Diwali Festival Guide",
        image: "https://i.postimg.cc/SjF8HhM1/Diwali2.jpg",
        type: "Festival",
        link: "/festivals/diwali",
        hint: "diwali celebration"
    },
    {
        slug: "significance-of-diyas-in-diwali",
        title: "The Deep Symbolism of the Diwali Diya",
        image: "https://i.postimg.cc/brM9vjDZ/Diya-diwali.webp",
        type: "Blog",
        link: "/blog/significance-of-diyas-in-diwali",
        hint: "diwali lamps"
    }
];

export default function DiwaliRitualsBlogPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <main className="container mx-auto px-6 py-12 md:py-24">
                <div className="max-w-6xl mx-auto space-y-12">
                    <div className="mb-8">
                        <Link href="/blog">
                            <Button variant="ghost" className="text-[#9AA1C0] hover:text-white uppercase font-bold text-[10px] tracking-widest p-0">
                                <ArrowLeft className="mr-2 h-3 w-3" /> Back to Journal
                            </Button>
                        </Link>
                    </div>

                    <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none animate-in fade-in duration-700">
                        <div className="flex flex-col lg:flex-row items-stretch">
                            <div className="lg:w-[45%] relative min-h-[400px]">
                                <Image 
                                    src={post.image} 
                                    fill 
                                    className="object-cover" 
                                    alt={post.title}
                                    data-ai-hint="lakshmi ganesh puja"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">How-To Guide</Badge>
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Diwali Specials</Badge>
                                    </div>
                                    <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter text-white leading-none">{post.title}</h1>
                                    <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium">
                                        {post.excerpt}
                                    </p>
                                </div>
                                <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <Sparkles className="w-4 h-4 text-[#E8A33D]" />
                                        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#6E7495]">Written by Team Utsavs</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <div className="max-w-4xl mx-auto space-y-12">
                        <article className="prose prose-invert max-w-none text-[#9AA1C0] text-lg leading-relaxed font-medium">
                            <p>Diwali, the festival of lights, is the most anticipated celebration in the Hindu calendar. The heart of the festival lies in the Lakshmi Puja performed on the Amavasya night. It is crucial to perform the rituals with devotion and according to traditional timings.</p>

                            <h2 className="text-white font-headline text-3xl font-bold mt-12 mb-6">Lakshmi Puja: Step-by-Step Vidhi</h2>
                            <ol className="list-decimal space-y-4 pl-6">
                                <li><strong>Sthapana (Setup):</strong> Place a red cloth on a raised platform (chowki). Create a lotus with rice grains and place idols of Goddess Lakshmi and Lord Ganesha on it.</li>
                                <li><strong>Kalash Sthapana:</strong> Place a kalash filled with water, a betel nut, flower, and coin. Arrange five mango leaves on the kalash and place a coconut on top.</li>
                                <li><strong>Puja:</strong> Begin by worshipping Lord Ganesha, the remover of obstacles. Then, invoke Goddess Lakshmi. Offer flowers, fruits, and sweets while reciting mantras.</li>
                                <li><strong>Aarti:</strong> Conclude the ceremony with the Lakshmi Aarti, ringing bells and showering flowers in devotion.</li>
                            </ol>

                            <h2 className="text-white font-headline text-3xl font-bold mt-12 mb-6">Stunning Decoration Ideas</h2>
                            <div className="grid md:grid-cols-2 gap-8 not-prose">
                                <Card className="bg-white/5 border-white/10 p-8 rounded-3xl">
                                    <Lightbulb className="w-8 h-8 text-[#E8A33D] mb-4" />
                                    <h4 className="text-xl font-bold text-white mb-2">Eco-Friendly Lights</h4>
                                    <p className="text-sm text-[#9AA1C0]">Embrace traditional clay diyas. For electric accents, choose energy-saving LEDs and create lacy patterns on your balcony.</p>
                                </Card>
                                <Card className="bg-white/5 border-white/10 p-8 rounded-3xl">
                                    <Sparkles className="w-8 h-8 text-[#4FD1C5] mb-4" />
                                    <h4 className="text-xl font-bold text-white mb-2">Floating Rangoli</h4>
                                    <p className="text-sm text-[#9AA1C0]">Create a centerpiece by floating petals and tea-lights in a large brass bowl (urli). It's simple, elegant, and timeless.</p>
                                </Card>
                            </div>

                            <div className="not-prose my-16 bg-white/5 border border-white/10 rounded-[32px] p-10">
                                <h3 className="font-headline text-2xl font-bold mb-8 text-center text-white">Diwali Gifting Intelligence</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
                                    <ProductCard product={products.omayFoodsWonderful} />
                                    <ProductCard product={products.indianArtVillaCopperSet} />
                                </div>
                            </div>
                        </article>

                        <div className="pt-12 border-t border-white/5">
                            <ShareButtons title={post.title} />
                            <RelatedContent items={relatedContent} />
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
