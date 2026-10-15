import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Leaf } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ShareButtons } from "@/components/ShareButtons";
import type { Metadata } from 'next';
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/product-data";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";

const post = { 
    title: "Love Festivals, Hate Waste? Your Ultimate Guide to a Green Celebration", 
    image: "https://i.postimg.cc/XNyGGLXt/eco-friendly.jpg",
    excerpt: "Discover how to blend rich cultural traditions with sustainable practices. Our guide offers creative, conscious ways to celebrate with joy."
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
};

export default function EcoFriendlyFestivalsBlogPage() {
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
                                    alt="Eco-friendly festival decorations"
                                    data-ai-hint="eco-friendly decor"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">How-To Guide</Badge>
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Sustainability</Badge>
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

                    <div className="max-w-4xl mx-auto space-y-12">
                        <article className="prose prose-invert max-w-none text-[#9AA1C0] text-lg leading-relaxed font-medium">
                            <p>Indian festivals are a breathtaking explosion of color, devotion, community, and joy. But as our celebrations have grown in scale, so has their environmental footprint. Embracing eco-friendly celebrations isn't about diminishing the joy; it's about amplifying it by aligning our actions with the very values our festivals teach us: respect, harmony, and gratitude.</p>
                            
                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">Why Conscious Celebration Matters</h3>
                            <p>The essence of nearly every Indian festival is a celebration of nature's bounty and the divine forces that govern it. By choosing sustainable practices, we are not adopting a new trend; we are returning to the roots of these celebrations.</p>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">Simple Steps for a Big Impact</h3>
                            
                            <h4 className="text-white font-bold text-xl mt-8 mb-4">1. Natural Decorations</h4>
                            <p>Instead of plastic streamers, use fresh flowers like marigolds, mango leaves for door hangings, and create 'rangoli' with rice flour, turmeric, or flower petals. These not only look beautiful but also return to the earth without harm.</p>

                            <h4 className="text-white font-bold text-xl mt-8 mb-4">2. The Eco-Friendly Idol</h4>
                            <p>For festivals like Ganesh Chaturthi, opt for idols made from natural, unbaked clay (shadu mati). These dissolve gracefully in water, unlike Plaster of Paris which pollutes our rivers.</p>
                            
                            <div className="not-prose my-16 bg-white/5 border border-white/10 rounded-[32px] p-10">
                                <h3 className="font-headline text-2xl font-bold mb-8 text-center text-white">Eco-Friendly Gifts</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
                                    <ProductCard product={products.anumalaJuteBag} />
                                    <ProductCard product={products.doubleRCanvasBag} />
                                </div>
                            </div>

                            <h4 className="text-white font-bold text-xl mt-8 mb-4">3. A Greener Festival of Lights</h4>
                            <p>Embrace traditional clay 'diyas'. They support local artisans and create a more serene glow than electric lights. Most importantly, say no to noise-polluting firecrackers.</p>

                            <h4 className="text-white font-bold text-xl mt-8 mb-4">4. Safe, Natural Colors</h4>
                            <p>For Holi, rediscover the tradition of making your own colors from kitchen ingredients: turmeric for yellow, hibiscus for red, and henna for green. It's safe for your skin and the planet.</p>
                        </article>

                        <div className="pt-12 border-t border-white/5">
                            <ShareButtons title={post.title} />
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
