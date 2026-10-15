import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Palette, Drama, BookOpen } from "lucide-react";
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
  title: "Navratri & Dussehra: The Ultimate 10-Day Guide | Utsavs",
  description: "Your essential guide to the 10 days of celebration! Understand the significance of the 9 colors and the story behind Dussehra's Ravan Dahan.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/Zn3Rzsz8/navratri1.jpg', width: 1200, height: 800, alt: 'Navratri Guide' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/Zn3Rzsz8/navratri1.jpg'],
  }
};

const post = { 
    title: "Navratri & Dussehra: A 10-Day Guide to Garba, Gods, and Victory", 
    image: "https://i.postimg.cc/Zn3Rzsz8/navratri1.jpg",
    excerpt: "Understand the core rituals of the ten-day stretch from Navratri to Dussehra. From the nine avatars of Durga to the fiery spectacle of Ravan Dahan."
};

const relatedContent: RelatedItem[] = [
    {
        slug: "dussehra",
        title: "Dussehra Festival Guide",
        image: "https://i.postimg.cc/wMVZW9fk/dussehra.jpg",
        type: "Festival",
        link: "/festivals/dussehra",
        hint: "dussehra celebration"
    },
    {
        slug: "navratri",
        title: "Navratri Festival Guide",
        image: "https://i.postimg.cc/Zn3Rzsz8/navratri1.jpg",
        type: "Festival",
        link: "/festivals/navratri",
        hint: "garba dance"
    },
    {
        slug: "9-avatars-of-durga-a-navratri-special",
        title: "Navratri's Nine Nights",
        image: "https://i.postimg.cc/GhWjwdnN/Navratri.jpg",
        type: "Blog",
        link: "/blog/9-avatars-of-durga-a-navratri-special",
        hint: "garba dance"
    }
];

export default function NavratriDussehraGuideBlogPage() {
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
                                    data-ai-hint="garba dance"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">How-To Guide</Badge>
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Traditions</Badge>
                                    </div>
                                    <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter text-white leading-none">{post.title}</h1>
                                    <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium">
                                        {post.excerpt}
                                    </p>
                                </div>
                                <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <BookOpen className="w-4 h-4 text-[#E8A33D]" />
                                        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#6E7495]">Written by Team Utsavs</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <div className="max-w-4xl mx-auto space-y-12">
                        <article className="prose prose-invert max-w-none text-[#9AA1C0] text-lg leading-relaxed font-medium">
                            <p>The ten days from Navratri to Dussehra are among the most vibrant in the Hindu calendar. It's a period of fasting, feasting, dance, and devotion, celebrating the ultimate victory of good over evil.</p>

                            <h2 className="font-headline text-3xl font-bold text-white mt-12 mb-6">Navratri: Nine Nights of Color & Dance</h2>
                            <p>Navratri is dedicated to the nine forms of Goddess Durga. A key tradition is wearing a specific color each day to honor the goddess, reflecting a distinct spiritual power.</p>
                            
                            <div className="not-prose my-12 bg-white/5 border border-white/10 rounded-[32px] p-8 md:p-12">
                                <h3 className="text-white font-headline text-2xl font-bold mb-8 flex items-center gap-3"><Palette className="text-[#E8A33D]" /> The 9 Colors of Navratri</h3>
                                <ul className="grid sm:grid-cols-2 gap-4 list-none p-0 text-sm font-medium">
                                    <li className="flex gap-3"><span className="w-2 h-2 rounded-full bg-orange-500 mt-1.5" /> <strong>Orange:</strong> Energy and warmth.</li>
                                    <li className="flex gap-3"><span className="w-2 h-2 rounded-full bg-white mt-1.5" /> <strong>White:</strong> Purity and peace.</li>
                                    <li className="flex gap-3"><span className="w-2 h-2 rounded-full bg-red-600 mt-1.5" /> <strong>Red:</strong> Passion and fearlessness.</li>
                                    <li className="flex gap-3"><span className="w-2 h-2 rounded-full bg-blue-700 mt-1.5" /> <strong>Royal Blue:</strong> Health and wealth.</li>
                                    <li className="flex gap-3"><span className="w-2 h-2 rounded-full bg-yellow-400 mt-1.5" /> <strong>Yellow:</strong> Happiness and brightness.</li>
                                    <li className="flex gap-3"><span className="w-2 h-2 rounded-full bg-green-600 mt-1.5" /> <strong>Green:</strong> New beginnings and growth.</li>
                                    <li className="flex gap-3"><span className="w-2 h-2 rounded-full bg-gray-500 mt-1.5" /> <strong>Grey:</strong> Power to destroy evil.</li>
                                    <li className="flex gap-3"><span className="w-2 h-2 rounded-full bg-purple-700 mt-1.5" /> <strong>Purple:</strong> Intellect and ambition.</li>
                                    <li className="flex gap-3"><span className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5" /> <strong>Peacock Green:</strong> Wisdom and fulfillment.</li>
                                </ul>
                            </div>
                            
                            <div className="not-prose my-16 bg-white/5 border border-white/10 rounded-[32px] p-10">
                                <h3 className="font-headline text-2xl font-bold mb-8 text-center text-white">Garba Night Essentials</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
                                    <ProductCard product={products.mpkStationerySet} />
                                    <ProductCard product={products.baalWaterBottleSet} />
                                </div>
                            </div>

                            <h2 className="font-headline text-3xl font-bold text-white mt-12 mb-6">Dussehra: The Tenth Day of Victory</h2>
                            <p>Dussehra, or Vijayadashami, celebrates Lord Rama's victory over the ten-headed demon king Ravana. The festival culminates in 'Ravan Dahan', where giant effigies are burnt in massive public gatherings.</p>
                            
                            <Card className="my-12 bg-[#171D3A] border-white/10 p-8 md:p-12 rounded-[32px]">
                                <h3 className="font-headline text-2xl font-bold text-white mb-4 flex items-center gap-3"><Drama className="text-[#4FD1C5]" /> Ravan Dahan: The Fiery Spectacle</h3>
                                <p className="text-[#9AA1C0] text-lg leading-relaxed font-medium">The burning of the effigies symbolizes the destruction of evil and is followed by spectacular fireworks. It's a powerful reminder that good always triumphs.</p>
                            </Card>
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
