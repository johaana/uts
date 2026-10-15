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
    title: "The Day a River of Milk Flowed: The Myth Behind the Kumbh Mela", 
    image: "https://i.postimg.cc/Vk64221w/kumbh-mela.jpg",
    excerpt: "Understand the significance of the Kumbh Mela, the largest peaceful gathering in the world and a cornerstone of Hindu faith, born from a celestial battle for a pot of immortal nectar."
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
};

const relatedContent: RelatedItem[] = [
    {
        slug: "maha-shivaratri",
        title: "Maha Shivaratri",
        image: "https://i.postimg.cc/52NbWR80/mahashivratri.jpg",
        type: "Festival",
        link: "/festivals/maha-shivaratri",
        hint: "shiva statue"
    },
    {
        slug: "makar-sankranti",
        title: "Makar Sankranti",
        image: "https://i.postimg.cc/gJrdvSxD/makar-sankranti.jpg",
        type: "Festival",
        link: "/festivals/makar-sankranti",
        hint: "kites festival"
    },
    {
        slug: "ram-navami",
        title: "Ram Navami",
        image: "https://i.postimg.cc/Vvqmzy7S/ram-navami.webp",
        type: "Festival",
        link: "/festivals/ram-navami",
        hint: "lord rama"
    }
];

export default function KumbhMelaBlogPage() {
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
                                    data-ai-hint="kumbh mela pilgrimage"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E94368]/30 text-[#E94368] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Deep Dive</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Global Scale</Badge>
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
                            <p className="text-2xl font-serif italic text-white/90 border-l-4 border-[#4FD1C5] pl-8 py-2">
                                The Kumbh Mela is not just a festival; it is the largest peaceful congregation of humanity on the planet.
                            </p>
                            <p>Recognized by UNESCO as an Intangible Cultural Heritage of Humanity, it is a pilgrimage of immense faith, where millions of devotees gather to bathe in the holy waters—an act believed to cleanse them of all sins and free them from the cycle of rebirth.</p>

                            <h2 className="font-headline text-3xl font-bold text-white mt-12 mb-6">The Legend of the Nectar of Immortality</h2>
                            <p>The origin of the Kumbh Mela is rooted in Hindu mythology. It is believed that during a cosmic battle between the gods (Devas) and demons (Asuras) over a pot (Kumbh) of nectar of immortality, a few drops of the precious liquid fell to Earth at four specific locations: Prayagraj, Haridwar, Ujjain, and Nashik.</p>
                            
                            <h3 className="font-headline text-2xl font-bold text-white mt-12 mb-6">Key Aspects of the Kumbh Mela:</h3>
                            <ul className="space-y-4 list-none p-0">
                                <li className="bg-white/5 p-6 rounded-2xl border border-white/10"><strong>The Royal Bath (Shahi Snan):</strong> The most auspicious event, where various orders of sadhus and ascetics lead the bathing ritual.</li>
                                <li className="bg-white/5 p-6 rounded-2xl border border-white/10"><strong>Spiritual Discourses:</strong> A hub of learning, with countless gurus and yogis offering discourses (pravachans) and teachings.</li>
                                <li className="bg-white/5 p-6 rounded-2xl border border-white/10"><strong>A City of Tents:</strong> A massive temporary city springs up on the riverbanks to accommodate millions of pilgrims.</li>
                            </ul>

                            <p className="mt-8">Attending the Kumbh Mela is to witness a tradition that has continued unbroken for centuries, a powerful testament to the enduring power of faith in India.</p>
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
