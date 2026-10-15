import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, BookOpen, Sparkles } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ShareButtons } from "@/components/ShareButtons";
import type { Metadata } from 'next';
import { RelatedContent, RelatedItem } from "@/components/RelatedContent";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "The Deep Symbolism of the Diwali Diya | Utsavs",
  description: "Discover the deep cultural and spiritual meaning behind lighting diyas during the festival of lights. From symbolizing the victory of good over evil to welcoming the goddess Lakshmi.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/brM9vjDZ/Diya-diwali.webp', width: 1200, height: 800, alt: 'Diwali Lamps' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/brM9vjDZ/Diya-diwali.webp'],
  }
};

const post = {
    title: "More Than a Lamp: The Deep Symbolism of the Diwali Diya",
    image: "https://i.postimg.cc/brM9vjDZ/Diya-diwali.webp",
    excerpt: "Discover the deep cultural and spiritual meaning behind lighting diyas during the festival of lights. From symbolizing the victory of good over evil to welcoming the goddess Lakshmi."
};

const relatedContent: RelatedItem[] = [
    {
        slug: "diwali",
        title: "Diwali Guide",
        image: "https://i.postimg.cc/SjF8HhM1/Diwali2.jpg",
        type: "Festival",
        link: "/festivals/diwali",
        hint: "diwali celebration"
    },
    {
        slug: "ladoo",
        title: "Besan Ladoo Recipe",
        image: "https://i.postimg.cc/9MkWX5gm/Besan-Laddoo.webp",
        type: "Recipe",
        link: "/recipes/ladoo",
        hint: "gram flour ladoo"
    },
    {
        slug: "celebrate-with-conscience-eco-friendly-festivals",
        title: "Guide to a Green Celebration",
        image: "https://i.postimg.cc/XNyGGLXt/eco-friendly.jpg",
        type: "Blog",
        link: "/blog/celebrate-with-conscience-eco-friendly-festivals",
        hint: "eco-friendly decor"
    }
];

export default function DiyaSignificanceBlogPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <main className="container mx-auto px-6 py-12 md:py-24 text-left">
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
                                    data-ai-hint="diwali lamps"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Deep Dive</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Spiritual Science</Badge>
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
                            <p className="text-2xl font-serif italic text-white/90 border-l-4 border-[#E8A33D] pl-8 py-2">
                                The simple earthen lamp, or 'diya', is more than just a decorative item; it's a profound symbol in Hinduism.
                            </p>
                            
                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">The Symbolism of Light</h3>
                            <p>Lighting a diya is an act of reverence and a prayer to dispel the darkness from our lives and minds. It represents the triumph of light over darkness, good over evil, and knowledge over ignorance. This ritual is the very essence of Diwali—the Festival of Lights.</p>

                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">Welcoming Goddess Lakshmi</h3>
                            <p>Diwali is intrinsically linked with the worship of Goddess Lakshmi, the bestower of wealth and prosperity. It is believed that on the night of Diwali, the goddess visits the homes of her devotees. A brightly lit home is seen as a beacon for prosperity and auspiciousness, signaling to the goddess that the household is ready to receive her blessings.</p>

                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">A Story from the Ramayana</h3>
                            <p>The tradition is also tied to the epic Ramayana. Diwali celebrates the return of Lord Rama to his kingdom of Ayodhya after 14 years of exile and defeating Ravana. Overjoyed by his return, the people of Ayodhya illuminated the entire city with rows of earthen lamps, a celebration of homecoming that we recreate every year.</p>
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
