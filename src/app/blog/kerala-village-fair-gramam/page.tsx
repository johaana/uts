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
    title: "Step Back in Time at Gramam, Kerala's Unique Village Fair", 
    image: "https://i.postimg.cc/fydk3zxs/gramam.png",
    excerpt: "Experience the authentic culture of Kerala at the Gramam village fair. A celebration of traditional arts, crafts, and food near Kovalam."
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
};

const relatedContent: RelatedItem[] = [
    {
        slug: "onam",
        title: "Onam Festival Guide",
        image: "https://i.postimg.cc/0564g0S7/nandu-menon-h-GHldb-Cg-YDA-unsplash.jpg",
        type: "Festival",
        link: "/festivals/onam",
        hint: "onam feast"
    },
    {
        slug: "thrissur-pooram-keralas-grandest-festival",
        title: "Thrissur Pooram",
        image: "https://i.postimg.cc/j28kQ9WT/thrissur-puram-festival-2.jpg",
        type: "Blog",
        link: "/blog/thrissur-pooram-keralas-grandest-festival",
        hint: "kerala temple festival"
    },
    {
        slug: "vishu",
        title: "Vishu",
        image: "https://i.postimg.cc/7PdPNkMT/vishu-celebration.png",
        type: "Festival",
        link: "/festivals/vishu",
        hint: "vishu kani"
    }
];

export default function GramamVillageFairPage() {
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
                                    data-ai-hint="kerala village fair"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Travel Ideas</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Heritage</Badge>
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
                            <h2 className="font-headline text-3xl font-bold text-white mb-6">An Authentic Glimpse of Rural Kerala</h2>
                            <p>The Kerala Village Fair, or 'Gramam', is a unique cultural festival held annually, offering travelers an authentic glimpse into the traditional life of God's Own Country. Usually set up near the scenic beaches of Kovalam, the festival involves the recreation of a classic Keralian village, allowing visitors to step back in time and experience the region's rich heritage firsthand.</p>
                            
                            <h2 className="font-headline text-3xl font-bold text-white mt-12 mb-6">What is Gramam?</h2>
                            <p>At the heart of the fair is the recreation of a traditional village scene. You'll find a 'Nalukettu', the traditional quadrangular mansion of Kerala, along with the 'Chayakkada' (local tea shop) and other elements of a bygone era. This carefully curated environment serves as the stage for a celebration of Kerala's vibrant arts and culture.</p>

                            <h3 className="font-headline text-2xl font-bold text-white mt-12 mb-6">Experience the Best of Kerala's Traditions:</h3>
                            <ul className="space-y-4 list-none p-0">
                                <li className="bg-white/5 p-6 rounded-2xl border border-white/10"><strong>Folk Arts:</strong> Witness mesmerizing performances of subdued folk dances and music, bringing ancient traditions to life.</li>
                                <li className="bg-white/5 p-6 rounded-2xl border border-white/10"><strong>Artisan Craftsmanship:</strong> Watch skilled artisans at work, demonstrating traditional crafts like handloom weaving and pottery on spinning wheels.</li>
                                <li className="bg-white/5 p-6 rounded-2xl border border-white/10"><strong>Authentic Cuisine:</strong> The fair is a paradise for food lovers. Don't miss the opportunity to taste authentic Keralian dishes like 'Kappa' (tapioca) and 'Meen' (fish curry).</li>
                                <li className="bg-white/5 p-6 rounded-2xl border border-white/10"><strong>Cultural Performances:</strong> The evenings are filled with performances of classical art forms like Kathakali and Mohiniyattam.</li>
                            </ul>

                            <p className="mt-8">The Kerala Village Fair is more than just a festival; it's an immersive cultural experience that offers a deep and meaningful connection to the heritage of Kerala. It's a perfect destination for travelers seeking authenticity and a deeper understanding of regional Indian life.</p>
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
