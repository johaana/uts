import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Palette } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ShareButtons } from "@/components/ShareButtons";
import type { Metadata } from 'next';
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/product-data";
import { RelatedContent, RelatedItem } from "@/components/RelatedContent";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";

const post = {
    title: "From a Single Dot to a Divine Masterpiece: The Ancient Art of Rangoli",
    image: "https://i.postimg.cc/fRYfMpwb/Rangoli.jpg",
    excerpt: "Get inspired with beautiful and diverse rangoli patterns. From simple floral designs to intricate traditional art, find the perfect design to adorn your home."
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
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
    },
    {
        slug: "onam",
        title: "Onam",
        image: "https://i.postimg.cc/0564g0S7/nandu-menon-h-GHldb-Cg-YDA-unsplash.jpg",
        type: "Festival",
        link: "/festivals/onam",
        hint: "onam feast"
    }
];

export default function RangoliDesignsBlogPage() {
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
                                    data-ai-hint="rangoli design"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">How-To Guide</Badge>
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Art</Badge>
                                    </div>
                                    <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter text-white leading-none">{post.title}</h1>
                                    <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium">
                                        {post.excerpt}
                                    </p>
                                </div>
                                <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <Palette className="w-4 h-4 text-[#4FD1C5]" />
                                        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#6E7495]">Written by Team Utsavs</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <div className="max-w-4xl mx-auto space-y-12">
                        <article className="prose prose-invert max-w-none text-[#9AA1C0] text-lg leading-relaxed font-medium">
                            <p>The entrance to a Hindu home during a festival is a sacred threshold, a vibrant portal where art and devotion meet. This transformation begins not with elaborate structures, but with a single dot of colored powder on the ground. From this one point of focus, an intricate universe of patterns emerges, a divine masterpiece of symmetry and color known as Rangoli.</p>
                            
                            <div className="not-prose my-16 bg-white/5 border border-white/10 rounded-[32px] p-10">
                                <h3 className="font-headline text-2xl font-bold mb-8 text-center text-white">Get Started with Rangoli</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
                                    <ProductCard product={products.rangoliMat} />
                                    <ProductCard product={products.rangoliPowder} />
                                </div>
                            </div>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">1. Simple Flower Rangoli</h3>
                            <div className="my-8 flex justify-center">
                                <Image src="https://i.postimg.cc/KjmJJ0xv/Marigold-Flower-Rangoli.jpg" alt="Marigold Flower Rangoli" width={600} height={400} className="rounded-2xl shadow-xl" data-ai-hint="marigold rangoli" />
                            </div>
                            <p>This is the easiest design for beginners. Start with a central circle and draw petals around it to form a flower. You can use different colored powders for each petal. Add details like leaves and stems to make it more elaborate.</p>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">2. Geometric Pattern Rangoli</h3>
                            <div className="my-8 flex justify-center">
                                <Image src="https://i.postimg.cc/gkkghtgg/Geometric-Patterns-rangoli.jpg" alt="Geometric Patterns Rangoli" width={600} height={400} className="rounded-2xl shadow-xl" data-ai-hint="geometric rangoli" />
                            </div>
                            <p>Geometric rangolis look complex but are easy to create with a grid of dots. Connect the dots to form squares, triangles, and other shapes. Fill in the shapes with different colors to create a stunning pattern.</p>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">3. Traditional Peacock Rangoli</h3>
                            <p>The peacock is a symbol of beauty and grace in Indian culture. Draw the outline of a peacock and fill it with vibrant blues, greens, and gold. Use a darker color for the outline to make the design pop.</p>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">4. Diya Rangoli</h3>
                            <p>A diya rangoli is perfect for the festival of lights. Draw a large diya in the center and decorate it with smaller diyas and floral patterns around it. Use bright colors to represent light and celebration.</p>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">5. Auspicious Swastika Rangoli</h3>
                            <p>The swastika is an ancient symbol of good fortune. Create a swastika in the center and surround it with a circular border of intricate patterns. This design is both auspicious and beautiful.</p>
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
