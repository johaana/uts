import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, CheckCircle, Leaf } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ShareButtons } from "@/components/ShareButtons";
import type { Metadata } from 'next';
import { RelatedContent, RelatedItem } from "@/components/RelatedContent";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/product-data";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";

const post = { 
    title: "The 5-Step Guide to a 100% Eco-Friendly Ganesh Chaturthi", 
    image: "https://i.postimg.cc/YqXk9YD2/eco-ganesh-1.jpg",
    excerpt: "Celebrate the birth of Lord Ganesha with reverence for both tradition and nature. Discover beautiful, water-soluble idols, DIY clay kits, and sustainable decoration ideas."
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/YqXk9YD2/eco-ganesh-1.jpg', width: 1200, height: 800, alt: 'Eco-Friendly Ganesha' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/YqXk9YD2/eco-ganesh-1.jpg'],
  }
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
        slug: "celebrate-with-conscience-eco-friendly-festivals",
        title: "The Ultimate Guide to a Green Celebration",
        image: "https://i.postimg.cc/XNyGGLXt/eco-friendly.jpg",
        type: "Blog",
        link: "/blog/celebrate-with-conscience-eco-friendly-festivals",
        hint: "eco-friendly decor"
    },
    {
        slug: "modak",
        title: "Modak Recipe",
        image: "https://i.postimg.cc/ZYv7DzmT/ukadiche-modak-recipe.jpg",
        type: "Recipe",
        link: "/recipes/modak",
        hint: "steamed dumplings"
    }
];

export default function EcoFriendlyGaneshBlogPage() {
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
                                    data-ai-hint="eco-friendly ganesha"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Sustainability</Badge>
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">How-To Guide</Badge>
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
                            <p>Ganesh Chaturthi is a festival of immense joy and devotion. As we welcome the beloved Lord Ganesha into our homes, it's also a perfect opportunity to honor Mother Nature, who he represents. Traditionally, idols were made from river clay and returned to the earth, a beautiful symbol of life's cycle.</p>
                            
                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">Choosing the Heart of the Festival</h3>
                            <p>The single most impactful choice you can make is selecting a water-soluble idol. These idols are designed to dissolve gracefully, returning to the elements without harming aquatic life.</p>
                            
                            <div className="not-prose my-16 bg-white/5 border border-white/10 rounded-[32px] p-10">
                                <h3 className="font-headline text-2xl font-bold mb-8 text-center text-white">Eco-Friendly Idols</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                                    <ProductCard product={products.ecoFriendlyGanesha} />
                                    <ProductCard product={products.saudeepMittiGanesh} />
                                    <ProductCard product={products.tiedRibbonsGanesha} />
                                </div>
                            </div>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">DIY Ganesha: A Personal Touch</h3>
                            <p>For a truly personal and family-bonding experience, consider making your own Ganesha idol. It's a wonderful activity to do with children, teaching them the importance of the festival and sustainability from a young age.</p>

                            <div className="not-prose my-16 bg-white/5 border border-white/10 rounded-[32px] p-10">
                                <h3 className="font-headline text-2xl font-bold mb-8 text-center text-white">DIY Ganesha Clay Kits</h3>
                                <div className="max-w-xs mx-auto">
                                    <ProductCard product={products.terracottaClay} />
                                </div>
                            </div>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">Sustainable Decorations</h3>
                            <ul>
                                <li><strong>Use Natural Flowers & Leaves:</strong> Decorate your mandap with fresh flowers, mango leaves, and banana leaves instead of plastic and thermocol.</li>
                                <li><strong>Symbolic Immersion:</strong> Immerse your clay idol at home in a bucket or drum. You can then pour the water into your garden, a beautiful way to complete the cycle of life.</li>
                                <li><strong>Serve Prasad on Leaf Plates:</strong> Reduce waste by using traditional 'pattals' (leaf plates) or reusable steel utensils for serving prasad.</li>
                            </ul>
                            
                            <blockquote className="bg-white/5 border-white/10 p-8 rounded-2xl italic font-serif text-white/90 my-12">
                                <p>An eco-friendly celebration is the greatest offering we can make—one that honors both our beloved deity and the planet he represents.</p>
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
