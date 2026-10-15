import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Globe } from "lucide-react";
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
    title: "The Ship of the Desert's Royal Holiday: Inside the Bikaner Camel Festival", 
    image: "https://i.postimg.cc/cL5m84pX/bikaner-camel-festival.jpg",
    excerpt: "Explore the vibrant Bikaner Camel Festival, a unique celebration where the 'Ship of the Desert' is honored like royalty in a stunning display of Rajasthani culture."
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
};

const relatedContent: RelatedItem[] = [
    {
        slug: "pushkar-camel-fair-an-unforgettable-experience",
        title: "Pushkar Camel Fair: More Than Just a Market",
        image: "https://i.postimg.cc/rmVJnj2w/Pushkar-Camel-Fair.avif",
        type: "Blog",
        link: "/blog/pushkar-camel-fair-an-unforgettable-experience",
        hint: "pushkar camel fair"
    },
    {
        slug: "holi",
        title: "Holi Festival Guide",
        image: "https://i.postimg.cc/0276MjRN/Holi.jpg",
        type: "Festival",
        link: "/festivals/holi",
        hint: "holi celebration"
    },
    {
        slug: "diwali",
        title: "Diwali Festival Guide",
        image: "https://i.postimg.cc/SjF8HhM1/Diwali2.jpg",
        type: "Festival",
        link: "/festivals/diwali",
        hint: "diwali celebration"
    }
];

export default function BikanerCamelFestivalBlogPage() {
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
                                    data-ai-hint="bikaner camel festival"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Travel Ideas</Badge>
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Rajasthan Heritage</Badge>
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

                    <div className="max-w-4xl mx-auto space-y-12">
                        <article className="prose prose-invert max-w-none text-[#9AA1C0] text-lg leading-relaxed font-medium">
                            <p className="text-2xl font-serif italic text-white/90 border-l-4 border-[#E8A33D] pl-8 py-2">
                                The Bikaner Camel Festival is a vibrant two-day affair held annually in the heart of Rajasthan, dedicated to the animal that has been the lifeline of the desert people for centuries.
                            </p>
                            <p>Often called the 'Ship of the Desert', the camel is not just a mode of transport but a vital partner in the livelihood of the Rajasthani people. This festival, set against the majestic backdrop of the Junagarh Fort, is a colorful tribute to this resilient animal.</p>

                            <div className="my-12 flex justify-center">
                                <Image src="https://i.postimg.cc/02nZPCcg/bikaner-camel-3.jpg" width={700} height={450} alt="Decorated camel at Bikaner" className="rounded-2xl shadow-xl" data-ai-hint="decorated camel"/>
                            </div>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">What to Expect</h3>
                            <p>The festival kicks off with a spectacular procession of brightly adorned camels, each dressed in vibrant attire, traditional necklaces, and heavy anklets that jingle as they move. Both camels and their owners dress in their finest, creating a visual feast for spectators.</p>

                            <h3 className="text-white font-headline text-2xl font-bold mt-12 mb-4">Highlights of the Festival:</h3>
                            <ul className="grid md:grid-cols-2 gap-4 list-none p-0">
                                <li className="bg-white/5 p-6 rounded-2xl border border-white/10"><strong>Camel Races:</strong> Witness the surprising speed and agility of camels as they compete in thrilling races.</li>
                                <li className="bg-white/5 p-6 rounded-2xl border border-white/10"><strong>Beauty Pageants:</strong> Camels are judged on their decoration, agility, and overall appearance in unique beauty contests.</li>
                                <li className="bg-white/5 p-6 rounded-2xl border border-white/10"><strong>Traditional Dances:</strong> Experience the energy of Rajasthani folk dances like the Ghoomar and Kalbelia.</li>
                                <li className="bg-white/5 p-6 rounded-2xl border border-white/10"><strong>Local Delicacies:</strong> Savor world-famous Bikaner Bhujia and other regional specialties.</li>
                            </ul>
                            
                            <p className="mt-8">The Bikaner Camel Festival is more than just a celebration; it's a unique opportunity for travelers and photographers to witness the deep bond between humans and animals and to immerse themselves in the rich cultural tapestry of Rajasthan.</p>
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
