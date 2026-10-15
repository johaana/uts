import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Palette, Sparkles, ShieldCheck } from "lucide-react";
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
  title: "Ganesh Chaturthi Rituals: The Ultimate Celebration Guide | Utsavs",
  description: "Discover stunning murti designs, creative home decoration ideas, and the significance of Ganesh Visarjan rituals.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/SNGxJ8VJ/ganesh-chaturthi-festival.jpg', width: 1200, height: 800, alt: 'Ganesh Chaturthi Guide' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/SNGxJ8VJ/ganesh-chaturthi-festival.jpg'],
  }
};

const post = { 
    title: "Ganesh Chaturthi Rituals: The Ultimate Celebration Guide", 
    image: "https://i.postimg.cc/SNGxJ8VJ/ganesh-chaturthi-festival.jpg",
    excerpt: "Everything from choosing the right murti to beautiful decoration ideas and the spiritual significance of the final visarjan."
};

const relatedContent: RelatedItem[] = [
    {
        slug: "ganesh-chaturthi",
        title: "Ganesh Chaturthi Festival Guide",
        image: "https://i.postimg.cc/SNGxJ8VJ/ganesh-chaturthi-festival.jpg",
        type: "Festival",
        link: "/festivals/ganesh-chaturthi",
        hint: "ganesha idol"
    },
    {
        slug: "modak",
        title: "Modak Recipe",
        image: "https://i.postimg.cc/ZYv7DzmT/ukadiche-modak-recipe.jpg",
        type: "Recipe",
        link: "/recipes/modak",
        hint: "steamed dumplings"
    },
    {
        slug: "eco-friendly-ganesh-chaturthi-guide",
        title: "Guide to Eco-Friendly Ganesh Chaturthi",
        image: "https://i.postimg.cc/YqXk9YD2/eco-ganesh-1.jpg",
        type: "Blog",
        link: "/blog/eco-friendly-ganesh-chaturthi-guide",
        hint: "eco-friendly ganesha"
    }
];

export default function GaneshChaturthiGuideBlogPage() {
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
                                    data-ai-hint="ganesha idol"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">How-To Guide</Badge>
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Regional Rituals</Badge>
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

                    <div className="max-w-4xl mx-auto space-y-12 text-left">
                        <article className="prose prose-invert max-w-none text-[#9AA1C0] text-lg leading-relaxed font-medium">
                            <p>Ganesh Chaturthi is a time of immense joy, devotion, and creativity. Planning the perfect celebration is key to capturing the spiritual essence of the festival. This guide covers everything from selecting the murti to the final immersion.</p>

                            <h2 className="text-white font-headline text-3xl font-bold mt-12 mb-6">Artistic Murti Designs</h2>
                            <p>The heart of the celebration is the Ganesha idol. Trends are moving towards a blend of traditional craftsmanship and modern sustainability.</p>
                            
                            <div className="not-prose my-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                                <ProductCard product={products.ecoFriendlyGanesha} />
                                <ProductCard product={products.tiedRibbonsGanesha} />
                                <ProductCard product={products.saudeepMittiGanesh} />
                            </div>
                            
                            <h2 className="text-white font-headline text-3xl font-bold mt-12 mb-6">Creative Home Decor</h2>
                            <div className="not-prose my-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <ProductCard product={products.ganpatiDecorStand} />
                                <ProductCard product={products.rajasthanKraftToran} />
                                <ProductCard product={products.divyakoshLotusHanging} />
                            </div>

                            <h2 className="text-white font-headline text-3xl font-bold mt-12 mb-6">The Spirit of Visarjan</h2>
                            <p>The immersion represents Ganesha's return to his parents on Mount Kailash. It is a poignant ritual that reminds us of the cycle of birth, life, and rebirth.</p>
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
