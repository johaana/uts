import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Leaf, Droplets } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ShareButtons } from "@/components/ShareButtons";
import type { Metadata } from 'next';
import { RelatedContent, RelatedItem } from "@/components/RelatedContent";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";

const post = {
    title: "DIY Holi: Make Safe, Skin-Loving Colors in Your Own Kitchen",
    image: "https://i.postimg.cc/gkXKTrQ8/organic-holi-colours.webp",
    excerpt: "Before chemical colors became popular, Holi was played with fragrant, skin-friendly colors made from flowers and herbs. Learn how to make your own natural gulal."
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
};

const relatedContent: RelatedItem[] = [
    {
        slug: "holi",
        title: "Holi Festival Guide",
        image: "https://i.postimg.cc/0276MjRN/Holi.jpg",
        type: "Festival",
        link: "/festivals/holi",
        hint: "holi celebration"
    },
    {
        slug: "thandai",
        title: "Thandai Recipe",
        image: "https://i.postimg.cc/Y04CQqLL/Thandai.webp",
        type: "Recipe",
        link: "/recipes/thandai",
        hint: "holi drink"
    },
    {
        slug: "celebrate-with-conscience-eco-friendly-festivals",
        title: "Your Ultimate Guide to a Green Celebration",
        image: "https://i.postimg.cc/XNyGGLXt/eco-friendly.jpg",
        type: "Blog",
        link: "/blog/celebrate-with-conscience-eco-friendly-festivals",
        hint: "eco-friendly decor"
    }
];

export default function NaturalHoliColorsBlogPage() {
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
                                    data-ai-hint="holi colors"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">How-To Guide</Badge>
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Eco-Friendly</Badge>
                                    </div>
                                    <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter text-white leading-none">{post.title}</h1>
                                    <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium">
                                        {post.excerpt}
                                    </p>
                                </div>
                                <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <Leaf className="w-4 h-4 text-[#4FD1C5]" />
                                        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#6E7495]">Written by Team Utsavs</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <div className="max-w-4xl mx-auto space-y-12 text-left">
                        <article className="prose prose-invert max-w-none text-[#9AA1C0] text-lg leading-relaxed font-medium">
                            <p>Modern Holi colors often contain harmful chemicals. Making a switch to natural, homemade colors is not only safer but also connects us back to the traditional, eco-friendly roots of the festival.</p>

                            <h2 className="text-white font-headline text-3xl font-bold mt-12 mb-6">The DIY Natural Palette</h2>
                            
                            <h3 className="text-white font-bold text-xl mt-8 mb-4">Yellow (Peela)</h3>
                            <p>Mix turmeric powder (haldi) with gram flour (besan) in equal proportions for a vibrant and skin-nourishing yellow powder.</p>

                            <h3 className="text-white font-bold text-xl mt-8 mb-4">Red (Laal)</h3>
                            <p>Use red sandalwood powder for a beautiful red gulal. You can also dry and grind hibiscus flowers.</p>

                            <h3 className="text-white font-bold text-xl mt-8 mb-4">Green (Hara)</h3>
                            <p>For a natural green, use pure henna (mehendi) powder mixed with flour.</p>
                            
                            <h3 className="text-white font-bold text-xl mt-8 mb-4">Magenta</h3>
                            <p>Grate or slice a beetroot and soak it in water overnight for a deep pinkish-red water that is completely safe.</p>

                            <blockquote className="bg-white/5 border-white/10 p-8 rounded-2xl italic font-serif text-white/90 my-12">
                                <p>Celebrating with natural colors is not a compromise; it's an enhancement. It makes the festival safer and more connected to the spirit of spring.</p>
                            </blockquote>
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
