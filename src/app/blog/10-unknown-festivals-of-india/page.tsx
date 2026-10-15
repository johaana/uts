import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, BookOpen } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ShareButtons } from "@/components/ShareButtons";
import type { Metadata } from 'next';
import { RelatedContent, RelatedItem } from "@/components/RelatedContent";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

const post = { 
    title: "Beyond Diwali: 10 Secret Festivals That Reveal the True Soul of India", 
    excerpt: "Venture off the beaten path and discover some of India's most unique and fascinating regional festivals that reveal the nation's true cultural heart.",
    image: "https://i.postimg.cc/59X4N23Q/unique-festivals1.webp"
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
};

const relatedContent: RelatedItem[] = [
    { slug: "bastar-dussehra", title: "Bastar Dussehra", image: "https://i.postimg.cc/wMVZW9fk/dussehra.jpg", type: "Festival", link: "/festivals/bastar-dussehra", hint: "dussehra celebration" },
    { slug: "theyyam", title: "Theyyam", image: "https://i.postimg.cc/HW7r9WfV/Theyyam.jpg", type: "Festival", link: "/festivals/theyyam", hint: "theyyam dancer" },
    { slug: "hornbill-festival", title: "Hornbill Festival", image: "https://i.postimg.cc/6pL9wGsd/Hornbill-Festival.webp", type: "Festival", link: "/festivals/hornbill-festival", hint: "naga festival" }
];

export default function UnknownFestivalsBlogPage() {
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
                                    data-ai-hint="tribal festival"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E94368]/30 text-[#E94368] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Lesser-Known Festivals</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Intelligence</Badge>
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
                                While Diwali's lights and Holi's colors capture global attention, India's cultural heart beats strongest in its lesser-known regional festivals.
                            </p>
                            <p>These are not just events; they are raw, authentic celebrations of life, community, and ancient traditions. Venture off the beaten path to discover the nation's true cultural heart.</p>

                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">1. Sekrenyi Festival, Nagaland</h3>
                            <p>Celebrated by the Angami Naga tribe in February, Sekrenyi is a ten-day festival of purification and sanctification. It involves elaborate rituals, traditional songs, and feasting, all aimed at cleansing the body and soul.</p>

                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">2. Sume-Gelirak Festival, Odisha</h3>
                            <p>A vibrant festival of the Bonda tribe, Sume-Gelirak is a time for forgiveness, love, and the selection of life partners. Celebrated over ten days, it involves the entire community participating in dance and music.</p>

                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">3. Mim Kut, Mizoram</h3>
                            <p>This harvest festival of the Kuki-Chin-Mizo tribes is celebrated after the maize harvest. Mim Kut is a time of thanksgiving, where people honor their ancestors and celebrate the bounty of the earth.</p>

                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">4. <Link href="/festivals/shigmo-festival" className="text-[#4FD1C5] hover:underline">Shigmo, Goa</Link></h3>
                            <p>While Goa is famous for its Carnival, Shigmo is its vibrant Hindu spring festival. It's a spectacular celebration of color, music, and folk dances like the Ghode Modni (horse dance) and Fugdi.</p>

                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">5. Puli Kali, Kerala</h3>
                            <p>Performed during Onam, Puli Kali, or the "Tiger Dance," is a folk art form where performers, painted like tigers and hunters, dance to the rhythm of traditional percussion instruments.</p>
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
