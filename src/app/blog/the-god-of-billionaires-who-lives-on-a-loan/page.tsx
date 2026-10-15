import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, BookOpen, ShieldCheck } from "lucide-react";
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
    title: "The God of Billionaires Who Lives on a Loan: Why Millions Offer Their Hair at Tirupati", 
    image: "https://i.postimg.cc/pT3kck0L/tirumala-tirupati-balaji-original.jpg",
    excerpt: "Tirupati is one of the richest temples in the world, yet its deity is eternally in debt. Discover the story of a divine loan and a celestial wedding."
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
};

const relatedContent: RelatedItem[] = [
    {
        slug: "famous-prasads-and-their-stories",
        title: "Stories of Famous Temple Foods",
        image: "https://i.postimg.cc/K858TgLJ/tirupati-laddu.jpg",
        type: "Blog",
        link: "/blog/famous-prasads-and-their-stories",
        hint: "temple food"
    },
    {
        slug: "akshaya-tritiya",
        title: "Akshaya Tritiya",
        image: "https://i.postimg.cc/Rh92QWRF/dhanteras1.webp",
        type: "Festival",
        link: "/festivals/akshaya-tritiya",
        hint: "gold coins"
    }
];

export default function TirupatiLoanBlogPage() {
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
                                    data-ai-hint="venkateswara idol"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Deep Dive</Badge>
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Divine Economics</Badge>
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
                            <p>The Sri Venkateswara Temple in Tirumala is a place of staggering contradictions. It is one of the richest religious institutions on Earth, yet its deity, Lord Venkateswara, is believed to be eternally in debt.</p>

                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">The Celestial Wedding and the Cosmic Loan</h3>
                            <p>According to legend, Lord Venkateswara fell in love with Princess Padmavati. To win her hand, he had to provide a colossal bridal price. Having left his divine abode, he sought a loan from Kubera, the treasurer of the gods. The loan was granted on the condition that it be repaid with interest until the end of the Kali Yuga.</p>
                            
                            <blockquote className="bg-white/5 border-white/10 p-8 rounded-2xl italic font-serif text-white/90">
                                <p>Every strand of hair offered at Tirupati is more than just a ritual; it is a transaction of faith—a surrendering of personal vanity to help a divine billionaire pay off an eternal loan.</p>
                            </blockquote>

                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">The Offering of Hair: A Sacrifice of Ego</h3>
                            <p>In Hindu philosophy, hair is a symbol of physical beauty and ego. By shaving their heads (tonsuring), devotees perform a powerful act of surrender. It is believed that Goddess Lakshmi considers this hair a form of wealth, and its sale generates revenue that goes directly toward repaying the Lord's cosmic debt.</p>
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
