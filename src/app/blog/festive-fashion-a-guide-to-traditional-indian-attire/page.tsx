import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Palette, Sparkles } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ShareButtons } from "@/components/ShareButtons";
import type { Metadata } from 'next';
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";

const post = {
    title: "The Language of Color: A Guide to Traditional Indian Festive Attire",
    image: "https://i.postimg.cc/Kj45FYzX/festive-Indian-attire.png",
    excerpt: "From vibrant sarees and lehengas to elegant kurtas and sherwanis, find inspiration for your festive wardrobe. Explore the significance of colors and fabrics."
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
};

export default function FestiveFashionBlogPage() {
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
                                    data-ai-hint="indian fashion"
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

                    <div className="max-w-4xl mx-auto space-y-12 text-left">
                        <article className="prose prose-invert max-w-none text-[#9AA1C0] text-lg leading-relaxed font-medium">
                            <p>Indian festivals are a feast for the senses, and dressing up in traditional attire is an integral part of the celebration. The vibrant colors and intricate designs are a reflection of our rich cultural heritage.</p>

                            <h2 className="text-white font-headline text-3xl font-bold mt-12 mb-6">For Women: Grace and Elegance</h2>
                            <ul>
                                <li><strong>The Saree:</strong> A timeless choice, the saree is the epitome of Indian grace. For grand occasions like Diwali, a lustrous Banarasi or Kanjeevaram silk is perfect.</li>
                                <li><strong>The Lehenga-Choli:</strong> Popular for festivals like Navratri, the swirling skirts are perfect for Garba and Dandiya nights.</li>
                            </ul>

                            <h2 className="text-white font-headline text-3xl font-bold mt-12 mb-6">For Men: Royalty and Sophistication</h2>
                             <ul>
                                <li><strong>The Kurta-Pajama:</strong> The classic, go-to outfit. A simple cotton kurta is great for a daytime puja, while a silk version is ideal for evening celebrations.</li>
                                <li><strong>The Nehru Jacket:</strong> A versatile addition that can be worn over a simple kurta to instantly elevate the look.</li>
                            </ul>

                            <h2 className="text-white font-headline text-3xl font-bold mt-12 mb-6">The Language of Colors</h2>
                            <ul>
                                <li><strong>Red:</strong> Symbolizes purity, love, and celebration.</li>
                                <li><strong>Yellow:</strong> Associated with knowledge and auspiciousness.</li>
                                <li><strong>Saffron:</strong> A sacred color representing purity and spiritual enlightenment.</li>
                            </ul>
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
