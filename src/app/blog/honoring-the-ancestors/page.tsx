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
    title: "Dancing with the Dead: How the World Honors Its Ancestors", 
    image: "https://i.postimg.cc/05F4GWkS/Dia-de-los-Muertos-Day-of-the-Dead-3.avif",
    excerpt: "From Mexico's vibrant Día de los Muertos to Japan's serene Obon festival, discover the beautiful and profound ways different cultures maintain a living connection with those who have passed on."
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
};

const relatedContent: RelatedItem[] = [
    {
        slug: "dia-de-los-muertos",
        title: "Día de los Muertos: A Joyful Celebration of Life",
        image: "https://i.postimg.cc/05F4GWkS/Dia-de-los-Muertos-Day-of-the-Dead-3.avif",
        type: "Festival",
        link: "/festivals/dia-de-los-muertos",
        hint: "day of the dead"
    },
    {
        slug: "obon-festival",
        title: "Obon Festival: Guiding the Ancestors Home",
        image: "https://i.postimg.cc/jdW1Dkgy/obon1.jpg",
        type: "Festival",
        link: "/festivals/obon-festival",
        hint: "japanese lanterns"
    },
    {
        slug: "famadihana",
        title: "Famadihana: The Turning of the Bones",
        image: "https://i.postimg.cc/jq39drXs/Famadihana.jpg",
        type: "Festival",
        link: "/festivals/famadihana",
        hint: "turning of bones"
    }
];

export default function HonoringAncestorsPage() {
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
                                    data-ai-hint="day of the dead"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E94368]/30 text-[#E94368] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Deep Dive</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Global Traditions</Badge>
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
                                Death is a universal human experience, but how we remember and honor those who have passed is incredibly diverse.
                            </p>
                            <p>For many cultures, the line between the living and the dead is not a final, impenetrable wall, but a permeable veil. Festivals dedicated to the dead are not always somber occasions; often, they are joyous, colorful, and life-affirming celebrations that keep the memory and spirit of ancestors alive. Let's explore some of the most beautiful and profound traditions of ancestor worship from around the globe.</p>

                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">Día de los Muertos (Mexico): A Vibrant Reunion</h3>
                            <p>Perhaps the most famous festival of the dead, Día de los Muertos is a two-day explosion of color and joy. It is believed that on these days, the souls of the deceased return to earth to be with their families. Far from being feared, these spirits are welcomed as honored guests. Families build beautiful altars, or 'ofrendas', laden with the favorite foods, drinks, and photos of their departed loved ones. Graves are cleaned and decorated with bright marigold flowers, and families gather in cemeteries to picnic, play music, and share stories, turning the graveyard into a place of lively reunion.</p>

                            <div className="my-12 flex justify-center">
                                <Image src="https://i.postimg.cc/jdW1Dkgy/obon1.jpg" alt="Obon Festival" width={600} height={400} className="rounded-2xl shadow-xl" data-ai-hint="floating lanterns" />
                            </div>

                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">Obon Festival (Japan): Guiding the Spirits Home</h3>
                            <p>Obon is a serene and beautiful Japanese Buddhist festival to honor the spirits of one's ancestors. It is believed that during Obon, the spirits of ancestors return to this world to visit their relatives. The celebration is a quiet and respectful affair. Families clean their homes and the graves of their ancestors, and offer food at home altars. The most iconic part of Obon is the 'Toro Nagashi', or the floating of lanterns. On the last evening of the festival, paper lanterns are illuminated and floated down rivers or into the sea. This breathtaking spectacle symbolizes the guiding of the ancestral spirits back to the spirit world, a gentle and poignant farewell.</p>
                            
                            <div className="my-12 flex justify-center">
                                 <Image src="https://i.postimg.cc/jq39drXs/Famadihana.jpg" alt="Famadihana" width={600} height={400} className="rounded-2xl shadow-xl" data-ai-hint="turning of bones" />
                            </div>

                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">Famadihana (Madagascar): The Turning of the Bones</h3>
                            <p>One of the most unique and intimate ancestor rituals is the 'Famadihana' of Madagascar. Every few years, families hold a grand celebration where they exhume the remains of their ancestors from the family crypt. They carefully re-wrap the bodies in fresh, fine silk shrouds and then, in an act of joyous communion, they dance with the bodies to live music. It's a time for the living to update the deceased on family news and to ask for their blessings. For the Malagasy people, Famadihana is a powerful act of love and remembrance, a way to maintain a physical and spiritual connection with those who came before them.</p>

                            <blockquote className="bg-white/5 border-white/10 p-8 rounded-2xl italic font-serif text-white/90">
                                <p>These festivals teach us a profound lesson: that memory is a form of love, and that as long as we tell their stories, our loved ones are never truly gone.</p>
                            </blockquote>
                            
                            <p>While the rituals may differ, the underlying sentiment is universal. These celebrations are a powerful testament to the enduring bond of family, the importance of lineage, and the human need to believe that our connections with those we love can transcend even death itself.</p>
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
