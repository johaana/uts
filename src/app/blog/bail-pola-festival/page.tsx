import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Heart } from "lucide-react";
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
    title: "The Day the Bulls Rest: Bail Pola, A Heartfelt Tribute to the Farmer's Closest Ally", 
    image: "https://i.postimg.cc/cJZ0Qj0H/Bail-Pola.jpg",
    excerpt: "Discover Bail Pola, the unique festival where farmers in Maharashtra and Chhattisgarh honor their bulls with decorations, worship, and a day of rest to express gratitude."
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
};

const relatedContent: RelatedItem[] = [
    {
        slug: "maad-festival-himachal-pradesh",
        title: "Maad Festival: Celebrating Livestock",
        image: "https://i.postimg.cc/VsJkRdHZ/animal-festival-maad.jpg",
        type: "Blog",
        link: "/blog/maad-festival-himachal-pradesh",
        hint: "himachal festival"
    },
    {
        slug: "puran-poli",
        title: "Puran Poli Recipe",
        image: "https://i.postimg.cc/jj8gBsCj/puranpoli.jpg",
        type: "Recipe",
        link: "/recipes/puran-poli",
        hint: "sweet flatbread"
    },
    {
        slug: "makar-sankranti",
        title: "Makar Sankranti",
        image: "https://i.postimg.cc/gJrdvSxD/makar-sankranti.jpg",
        type: "Festival",
        link: "/festivals/makar-sankranti",
        hint: "kites festival"
    }
];

export default function BailPolaBlogPage() {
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
                                    data-ai-hint="bull worship"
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
                                        <Heart className="w-4 h-4 text-[#E94368]" />
                                        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#6E7495]">Written by Team Utsavs</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <div className="max-w-4xl mx-auto space-y-12">
                        <article className="prose prose-invert max-w-none text-[#9AA1C0] text-lg leading-relaxed font-medium">
                            <p>In the agricultural heartlands of India, particularly in states like Maharashtra, Chhattisgarh, and Madhya Pradesh, the bond between a farmer and their bull is sacred. The Bail Pola festival is a beautiful and heartfelt expression of this bond.</p>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">The Rituals of Reverence</h3>
                            <p>The preparations for Bail Pola begin a day in advance. The bulls, who are the backbone of the farm, are given a complete day of rest. Their ropes are untied, and they are given a special massage with turmeric, ubtan, and oil.</p>
                            
                            <div className="my-12 flex justify-center">
                                <Image src="https://i.postimg.cc/T34wL1S4/Bail-Pola-Festival-4.jpg" width={700} height={450} alt="Decorated bull for Bail Pola" className="rounded-2xl shadow-xl" data-ai-hint="decorated bull"/>
                            </div>
                            <p>On the day of the festival, the bulls are bathed and meticulously decorated. Their horns are painted, and they are adorned with colorful clothes, flower garlands, and jingling bells. This transformation turns the hardworking animals into revered deities for a day.</p>
                            
                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">A Mythological Connection</h3>
                            <p>According to mythology, the festival is also linked to an event in Lord Krishna's life. It is said that when Krishna was young, he defeated a demon named Polasur who took the guise of a bull. The day was named Pola in honor of this event, solidifying its place in the cultural and spiritual landscape.</p>

                            <blockquote className="bg-white/5 border-white/10 p-8 rounded-2xl italic font-serif text-white/90">
                                <p>Bail Pola is more than just a festival; it is a tribute to the invaluable contribution of bulls in agriculture, reinforcing the principles of gratitude and community unity.</p>
                            </blockquote>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">A Celebration of Harmony</h3>
                            <p>While modern technology is changing agricultural practices, festivals like Bail Pola serve as a powerful reminder of the traditional Indian ethos of living in harmony with nature and respecting all forms of life.</p>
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
