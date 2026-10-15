import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, BookOpen } from "lucide-react";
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
    title: "Maad Festival: A Unique Himachali Celebration of Farmers and Animals", 
    image: "https://i.postimg.cc/VsJkRdHZ/animal-festival-maad.jpg",
    excerpt: "Explore the Maad Festival, a unique celebration where Himachali communities honor their livestock with songs, rituals, and reverence, highlighting an age-old bond."
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
};

const relatedContent: RelatedItem[] = [
    {
        slug: "bail-pola-festival",
        title: "Bail Pola Festival",
        image: "https://i.postimg.cc/cJZ0Qj0H/Bail-Pola.jpg",
        type: "Blog",
        link: "/blog/bail-pola-festival",
        hint: "bull worship"
    },
    {
        slug: "festivals-that-celebrate-animals",
        title: "Festivals That Celebrate Animals",
        image: "https://i.postimg.cc/yYMqHNjd/animal-fest-blog.png",
        type: "Blog",
        link: "/blog/festivals-that-celebrate-animals",
        hint: "animal worship"
    },
    {
        slug: "lohri",
        title: "Lohri",
        image: "https://i.postimg.cc/MGgSRZNM/lohri-1.webp",
        type: "Festival",
        link: "/festivals/lohri",
        hint: "lohri bonfire"
    }
];

export default function MaadFestivalBlogPage() {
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
                                    data-ai-hint="himachal festival"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E94368]/30 text-[#E94368] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Lesser-Known Festivals</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Agrarian Heritage</Badge>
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
                            <p className="text-2xl font-serif italic text-white/90 border-l-4 border-[#E94368] pl-8 py-2">
                                Himachal Pradesh, known as Devbhoomi, holds a rich tapestry of cultural practices celebrating the divine and the earthly.
                            </p>
                            <p>Among these is the Maad Festival, a unique celebration where communities honor their livestock—particularly cows, bulls, and calves—highlighting the age-old bond between humans and their animals. This festival serves as a reminder of the essential role livestock plays in traditional farming and rural households.</p>

                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">Maad Festival: A Community Celebration</h3>
                            <p>The Maad Festival is observed with great enthusiasm in regions like Karsog, Sunni, Bhajji, Arki, and Sundarnagar. Five days before the full moon of Sharad Purnima, the festivities begin as villagers gather each evening to sing songs dedicated to their animals. Women from each village sit together and sing Geetmala, often in the local Pahari dialect, celebrating the life and contribution of their livestock.</p>

                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">Rituals of Reverence</h3>
                            <p>Livestock are decorated with great care. Bulls and cows are adorned with vibrant colors, and garlands of wild flowers known as 'Boon' are placed around their necks. Their horns are polished and massaged with ghee, adding a sacred touch to their appearance.</p>
                            
                            <blockquote className="bg-white/5 border-white/10 p-8 rounded-2xl italic font-serif text-white/90">
                                <p>The essence of this festival lies in the belief that livestock is not just a resource but an integral part of the family.</p>
                            </blockquote>

                            <p className="mt-8">The Maad Festival acts as a bridge to the past, reminding society of the importance of these values in an increasingly industrialized world.</p>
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
