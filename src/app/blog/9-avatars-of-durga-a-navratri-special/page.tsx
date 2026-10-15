import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Sparkles } from "lucide-react";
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
    title: "The 9 Faces of Power: A Night-by-Night Guide to the Goddesses of Navratri",
    image: "https://i.postimg.cc/GhWjwdnN/Navratri.jpg",
    excerpt: "Explore the nine powerful forms of Goddess Durga worshipped during Navratri. Each avatar represents a different stage of her divine journey."
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/GhWjwdnN/Navratri.jpg', width: 1200, height: 800, alt: '9 Avatars of Durga' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/GhWjwdnN/Navratri.jpg'],
  }
};

const relatedContent: RelatedItem[] = [
    {
        slug: "navratri",
        title: "Navratri Festival Guide",
        image: "https://i.postimg.cc/J4JFtVYT/navratri1.jpg",
        type: "Festival",
        link: "/festivals/navratri",
        hint: "garba dance"
    },
    {
        slug: "dussehra",
        title: "Dussehra",
        image: "https://i.postimg.cc/wMVZW9fk/dussehra.jpg",
        type: "Festival",
        link: "/festivals/dussehra",
        hint: "dussehra celebration"
    },
    {
        slug: "sabudana-khichdi",
        title: "Sabudana Khichdi Recipe",
        image: "https://i.postimg.cc/3wRdZZ1y/sabudana-khichdi.jpg",
        type: "Recipe",
        link: "/recipes/sabudana-khichdi",
        hint: "tapioca pearl dish"
    }
];

export default function DurgaAvatarsBlogPage() {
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
                                    data-ai-hint="garba dance"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E94368]/30 text-[#E94368] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Deep Dive</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Divine Feminine</Badge>
                                    </div>
                                    <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter text-white leading-none">{post.title}</h1>
                                    <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium">
                                        {post.excerpt}
                                    </p>
                                </div>
                                <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <Sparkles className="w-4 h-4 text-[#E8A33D]" />
                                        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#6E7495]">Written by Team Utsavs</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <div className="max-w-4xl mx-auto space-y-12">
                        <article className="prose prose-invert max-w-none text-[#9AA1C0] text-lg leading-relaxed font-medium">
                            <p>Navratri is a nine-night spiritual odyssey celebrating the divine feminine. Each night is dedicated to one of the nine powerful forms of Goddess Durga, known as the Navadurgas. These avatars are not just different idols; they represent the various stages of Parvati's life and her journey to becoming the ultimate source of power, or 'Shakti'.</p>

                            <h3 className="text-white font-headline text-2xl font-bold mt-12 mb-4">Day 1: Shailaputri - The Daughter of the Mountains</h3>
                            <p>The first night honours Shailaputri, the daughter of the mountain king, Himavan. She represents nature, purity, and unwavering strength. As the first stage of Durga, she embodies the power of intention and the beginning of a spiritual journey.</p>

                            <h3 className="text-white font-headline text-2xl font-bold mt-12 mb-4">Day 2: Brahmacharini - The Ascetic</h3>
                            <p>The second form is Brahmacharini, representing Parvati's phase of intense penance to win Lord Shiva as her husband. She symbolizes devotion, determination, and the pursuit of knowledge.</p>

                            <h3 className="text-white font-headline text-2xl font-bold mt-12 mb-4">Day 3: Chandraghanta - The Bearer of the Half-Moon Bell</h3>
                            <p>After her marriage to Shiva, Parvati adorned her forehead with a bell-shaped half-moon, giving her this name. She is a symbol of beauty, bravery, and alertness. Her third eye is always open, ready to fight against evil.</p>

                            <h3 className="text-white font-headline text-2xl font-bold mt-12 mb-4">Day 4: Kushmanda - The Cosmic Creator</h3>
                            <p>It is believed that with her divine smile, she created the entire universe when there was nothing but darkness. She resides in the core of the sun, providing energy to the cosmos.</p>

                            <h3 className="text-white font-headline text-2xl font-bold mt-12 mb-4">Day 5: Skandamata - The Mother of Skanda</h3>
                            <p>The fifth form is Skandamata, the mother of the war god, Kartikeya. She represents the pure, unconditional love of a mother. By worshipping her, devotees also receive the blessings of her son.</p>

                            <h3 className="text-white font-headline text-2xl font-bold mt-12 mb-4">Day 6: Katyayani - The Warrior Goddess</h3>
                            <p>Born at the hermitage of sage Katyayana to destroy the demon Mahishasura, she embodies righteous anger against injustice and is a symbol of immense power.</p>

                            <h3 className="text-white font-headline text-2xl font-bold mt-12 mb-4">Day 7: Kalaratri - The Dark Night</h3>
                            <p>Kalaratri is the most ferocious form of the Goddess. With her dark complexion and fearsome appearance, she is the destroyer of all darkness, demons, and negative energies.</p>

                            <h3 className="text-white font-headline text-2xl font-bold mt-12 mb-4">Day 8: Mahagauri - The Great White Goddess</h3>
                            <p>The eighth form is Mahagauri, representing absolute purity. After years of penance, Lord Shiva cleansed her with the holy water of the Ganga, restoring her radiant beauty.</p>

                            <h3 className="text-white font-headline text-2xl font-bold mt-12 mb-4">Day 9: Siddhidatri - The Bestower of Supernatural Powers</h3>
                            <p>The final night is dedicated to Siddhidatri, the bestower of all 'siddhis' or supernatural powers. She is the culmination of the Navadurga journey, representing perfection and spiritual liberation.</p>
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
