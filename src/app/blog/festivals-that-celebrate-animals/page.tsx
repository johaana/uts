import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Heart, Globe } from "lucide-react";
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
    title: "A Guide to Animal Festivals: From Sacred Elephants to Worshipped Dogs", 
    image: "https://i.postimg.cc/yYMqHNjd/animal-fest-blog.png",
    excerpt: "From Nepal’s Kukur Tihar to Thailand’s Monkey Buffet, explore how festivals honour animals, the myths behind them, and contemporary welfare issues."
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
};

const relatedContent: RelatedItem[] = [
    {
        slug: "kukur-tihar",
        title: "Nepal's 'Day of the Dogs'",
        image: "https://i.postimg.cc/RCcT1Twd/kukur-tihar1.avif",
        type: "Festival",
        link: "/festivals/kukur-tihar",
        hint: "dog worship"
    },
    {
        slug: "pongal",
        title: "Pongal Festival Guide",
        image: "https://i.postimg.cc/bvmpScwr/pongal.jpg",
        type: "Festival",
        link: "/festivals/pongal",
        hint: "pongal dish"
    },
    {
        slug: "nag-panchami",
        title: "Nag Panchami",
        image: "https://i.postimg.cc/SRFm0QGF/nag-panchami.webp",
        type: "Festival",
        link: "/festivals/nag-panchami",
        hint: "snake worship"
    }
];

export default function AnimalFestivalsBlogPage() {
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
                                    data-ai-hint="animal worship"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Global Culture</Badge>
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Animal Heritage</Badge>
                                    </div>
                                    <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter text-white leading-none">{post.title}</h1>
                                    <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium">
                                        {post.excerpt}
                                    </p>
                                </div>
                                <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <Globe className="w-4 h-4 text-[#4FD1C5]" />
                                        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#6E7495]">Written by Team Utsavs</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <div className="max-w-4xl mx-auto space-y-12 text-left">
                        <article className="prose prose-invert max-w-none text-[#9AA1C0] text-lg leading-relaxed font-medium">
                            <p>Across cultures, animals appear in festivals as guardians, ancestors, workforce partners, and cosmological symbols. These rituals encode reciprocal relationships between humans and nonhumans—forms of gratitude and ecological memory.</p>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">Kukur Tihar (Nepal)</h3>
                            <p>On the second day of Nepal’s Tihar festival, dogs—both pet and stray—are decorated with marigold garlands and offered food. The ritual acknowledges dogs’ loyalty and assigns them a sacred role connected with Yama, the god of death.</p>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">Mattu Pongal (Tamil Nadu, India)</h3>
                            <p>Mattu Pongal, the third day of the harvest festival Pongal, honors cattle. Farmers bathe, decorate, and feed their cows and bulls—ritualized recognition of animals’ central role in agrarian life.</p>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">Golden Eagle Festival (Mongolia)</h3>
                            <p>The Golden Eagle Festival showcases the Kazakh falconry tradition in western Mongolia. Trained golden eagles hunt on horseback, demonstrating extraordinary coordination between handler and bird.</p>
                            
                            <blockquote className="bg-white/5 border-white/10 p-8 rounded-2xl italic font-serif text-white/90 my-12">
                                <p>Festivals that celebrate animals carry complex legacies: gratitude, myth, and livelihood. The modern movement seeks to transform spectacle into stewardship.</p>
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
