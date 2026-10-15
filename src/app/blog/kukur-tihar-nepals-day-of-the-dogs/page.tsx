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
    title: "He Refused to Enter Heaven Without His Dog. The Legend of Kukur Tihar.", 
    image: "https://i.postimg.cc/RCcT1Twd/kukur-tihar1.avif",
    excerpt: "A deep dive into the heartwarming festival where dogs are worshipped for their loyalty, based on an ancient myth from the Mahabharata."
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
};

const relatedContent: RelatedItem[] = [
    {
        slug: "kukur-tihar",
        title: "Kukur Tihar Festival Guide",
        image: "https://i.postimg.cc/RCcT1Twd/kukur-tihar1.avif",
        type: "Festival",
        link: "/festivals/kukur-tihar",
        hint: "dog worship"
    },
    {
        slug: "festivals-that-celebrate-animals",
        title: "A Guide to Animal Festivals",
        image: "https://i.postimg.cc/yYMqHNjd/animal-fest-blog.png",
        type: "Blog",
        link: "/blog/festivals-that-celebrate-animals",
        hint: "animal worship"
    },
    {
        slug: "diwali-regional-variations",
        title: "The Regional Nuance of Diwali",
        image: "https://i.postimg.cc/mg1bYqXc/Diwali-blog-same-fest.jpg",
        type: "Blog",
        link: "/blog/diwali-regional-variations",
        hint: "diwali collage"
    }
];

export default function KukurTiharBlogPage() {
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
                                    data-ai-hint="dog worship"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E94368]/30 text-[#E94368] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Deep Dive</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Animal Heritage</Badge>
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
                                In a corner of the world nestled among the Himalayas, the faithful and ancient bond between humans and dogs is celebrated with profound reverence.
                            </p>
                            <p>This is Kukur Tihar, Nepal's beautiful "Day of the Dogs." It is a day where every dog, from a pampered pet to a humble street stray, is honored as a divine being. This heartwarming festival serves as a powerful reminder of loyalty, companionship, and a spiritual connection that transcends species.</p>
                            
                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">What is Tihar? A Festival of Lights and Life</h3>
                            <p>To understand Kukur Tihar, one must first understand Tihar, the five-day Hindu festival of lights celebrated in Nepal. Each day is dedicated to honoring different beings:
                               <ul>
                                    <li><strong>Day 1 - Kaag Tihar:</strong> Worship of crows, believed to be the messengers of Yama.</li>
                                    <li><strong>Day 2 - Kukur Tihar:</strong> Worship of dogs, the loyal guardians of the afterlife.</li>
                                    <li><strong>Day 3 - Gai Tihar & Laxmi Puja:</strong> Worship of cows and the Goddess of Wealth.</li>
                                    <li><strong>Day 4 - Govardhan Puja:</strong> Worship of the ox, a vital partner in agriculture.</li>
                                    <li><strong>Day 5 - Bhai Tika:</strong> A day for brothers and sisters to celebrate their unique bond.</li>
                               </ul>
                            </p>

                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">The Heartwarming Rituals of Kukur Tihar</h3>
                            <p>On the second day of Tihar, the entire nation turns its attention to its canine friends. The rituals are performed with immense love and sincerity.</p>
                            <ul>
                                <li><strong>Mala (Flower Garlands):</strong> Adorning every dog with a beautiful garland of marigold flowers, a mark of respect and dignity.</li>
                                <li><strong>Tika (Vermillion Mark):</strong> A red tika applied to the dog's forehead, a powerful blessing acknowledging their divine role.</li>
                                <li><strong>Delicious Food:</strong> Offering a grand feast of milk, eggs, meat, or high-quality treats to pets and strays alike.</li>
                            </ul>
                            
                            <div className="flex justify-center my-12">
                               <Image src="https://i.postimg.cc/tTwx8B4m/kukurtihar.webp" alt="A dog with a marigold garland and tika" width={600} height={400} className="rounded-2xl shadow-xl" data-ai-hint="dog with garland"/>
                            </div>

                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">Mythology and Meaning: The Guardian of the Afterlife</h3>
                            <p>The reverence for dogs in Hindu mythology is profound. They are considered the messengers of Lord Yama, the god of death. In the epic Mahabharata, a dog faithfully follows prince Yudhishthira on his final journey to heaven. When told the dog cannot enter, Yudhishthira refuses paradise without his loyal companion. At that moment, the dog reveals itself to be the god Yama, testing the prince's righteousness.</p>

                            <blockquote className="bg-white/5 border-white/10 p-8 rounded-2xl italic font-serif text-white/90">
                                <p>Kukur Tihar is more than just a religious ritual; it is a universal lesson in compassion, a reminder that our world is richer when we treat all living beings with dignity.</p>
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
