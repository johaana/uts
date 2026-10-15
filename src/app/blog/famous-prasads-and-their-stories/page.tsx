import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Utensils, Heart } from "lucide-react";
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
    title: "Why Does Tirupati's Laddu Taste So Divine? The Stories Behind India's Famous Temple Foods", 
    image: "https://i.postimg.cc/K858TgLJ/tirupati-laddu.jpg",
    excerpt: "Journey through the divine flavors of India's famous temple offerings. Discover the legends behind iconic prasads like Tirupati Laddu and Jagannath Mahaprasad."
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
};

const relatedContent: RelatedItem[] = [
    {
        slug: "khechudi",
        title: "Khechudi Recipe",
        image: "https://i.postimg.cc/wvFzzvZZ/khechudi.jpg",
        type: "Recipe",
        link: "/recipes/khechudi",
        hint: "rice lentils"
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
        slug: "rath-yatra",
        title: "Rath Yatra Festival Guide",
        image: "https://i.postimg.cc/kXC7f44W/rath-yatra.jpg",
        type: "Festival",
        link: "/festivals/rath-yatra",
        hint: "chariot festival"
    }
];

export default function FamousPrasadsBlogPage() {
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
                                    data-ai-hint="temple food"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Food & Ritual</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Sacred Recipes</Badge>
                                    </div>
                                    <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter text-white leading-none">{post.title}</h1>
                                    <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium">
                                        {post.excerpt}
                                    </p>
                                </div>
                                <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <Utensils className="w-4 h-4 text-[#E8A33D]" />
                                        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#6E7495]">Written by Team Utsavs</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <div className="max-w-4xl mx-auto space-y-12 text-left">
                        <article className="prose prose-invert max-w-none text-[#9AA1C0] text-lg leading-relaxed font-medium">
                            <p>In India, food is more than just sustenance; it is a sacred offering, a symbol of devotion, and a tangible form of divine blessing. 'Prasad' is the food that is first offered to a deity and then distributed among devotees.</p>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">1. Tirupati Laddu, Andhra Pradesh</h3>
                            <p>Arguably the most famous prasad in the world, the Tirupati Laddu has a history stretching back over 300 years. The recipe is a closely guarded secret, prepared in a special temple kitchen called 'potu' by designated priests known as 'pachakas'.</p>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">2. Mahaprasad of Jagannath Temple, Odisha</h3>
                            <p>The Mahaprasad in Puri is a culinary marvel consisting of 56 different food items ('Chappan Bhog'). The cooking process is unique: seven pots are placed one on top of another, and miraculously, the food in the top pot gets cooked first.</p>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">3. Karah Prasad of the Golden Temple, Punjab</h3>
                            <p>This simple, warm, rich halwa is a symbol of equality and selfless service. It is made with just three main ingredients in equal proportions: whole wheat flour (atta), pure ghee, and sugar.</p>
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
