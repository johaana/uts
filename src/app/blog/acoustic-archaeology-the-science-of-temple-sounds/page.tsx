import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Radio } from "lucide-react";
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
    title: "Acoustic Archaeology: The Hidden Science Behind Sacred Temple Sounds", 
    image: "https://i.postimg.cc/Z5hKML4T/temple-bell1.jpg",
    excerpt: "Why does a temple bell instantly calm the mind? We explore the fascinating science of 'sacred acoustics' and how ancient temple sounds are designed to alter consciousness."
};

export const metadata: Metadata = {
  title: `${post.title} | Utsavs`,
  description: post.excerpt,
};

const relatedContent: RelatedItem[] = [
    {
        slug: "home-puja-guide-for-beginners",
        title: "A Beginner's Guide to Home Puja",
        image: "https://i.postimg.cc/8PYnpyjS/home-puja.webp",
        type: "Blog",
        link: "/blog/home-puja-guide-for-beginners",
        hint: "home altar"
    },
    {
        slug: "maha-shivaratri",
        title: "Maha Shivaratri",
        image: "https://i.postimg.cc/52NbWR80/mahashivratri.jpg",
        type: "Festival",
        link: "/festivals/maha-shivaratri",
        hint: "shiva statue"
    },
    {
        slug: "why-do-we-break-coconuts",
        title: "Why Do We Break Coconuts?",
        image: "https://i.postimg.cc/dVF0D97h/coconut.webp",
        type: "Blog",
        link: "/blog/why-do-we-break-coconuts",
        hint: "coconut ritual"
    }
];

export default function AcousticArchaeologyBlogPage() {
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
                                    data-ai-hint="temple bell sound"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Deep Dive</Badge>
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Sacred Science</Badge>
                                    </div>
                                    <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter text-white leading-none">{post.title}</h1>
                                    <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium">
                                        {post.excerpt}
                                    </p>
                                </div>
                                <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <Radio className="w-4 h-4 text-[#4FD1C5]" />
                                        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#6E7495]">Written by Team Utsavs</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <div className="max-w-4xl mx-auto space-y-12">
                        <article className="prose prose-invert max-w-none text-[#9AA1C0] text-lg leading-relaxed font-medium">
                            <p className="text-2xl font-serif italic text-white/90 border-l-4 border-[#4FD1C5] pl-8 py-2">
                                Hindu rituals are a multi-sensory experience. The fragrance of incense, the taste of prasad, the sight of the deity—and most profoundly, the sound.
                            </p>
                            <p>From the sharp, resonant ring of a temple bell to the deep, primordial hum of a conch shell, sound is not just an accompaniment to worship; it is worship itself. But is there more to these ancient sounds than just tradition? Welcome to the fascinating field of acoustic archaeology.</p>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">The Temple Bell (Ghanta): Unifying Mind and Body</h3>
                            <p>When you enter a temple, the first act is often to ring the bell. It’s a call to the divine, an announcement of your arrival. But the science behind its sound is remarkable. Temple bells are not made of ordinary brass. They are crafted from a specific blend of metals, typically including cadmium, lead, copper, zinc, nickel, chromium, and manganese.</p>
                            
                            <p><strong>The Science:</strong> When struck, the bell produces a sound that creates a clear echo that can last for several seconds. The frequency of this sound is designed to unify the left and right hemispheres of the brain. The moment you ring the bell, your mind is momentarily emptied of thought, entering a transient state of heightened awareness.</p>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">The Conch Shell (Shankha): A Primordial Sound</h3>
                            <p>The blowing of the conch shell, or 'Shankha', is another powerful sonic element. Its sound is deep, resonant, and believed to be the primordial sound of creation, the 'Om' itself.</p>
                            
                            <p><strong>The Science:</strong> The sound of the Shankha is believed to destroy negative energy and purify the environment. From a scientific perspective, blowing a conch shell provides an excellent exercise for the lungs and respiratory system. The vibrations it produces travel far, creating a sense of sacredness.</p>

                            <h3 className="text-white font-headline text-3xl font-bold mt-12 mb-6">The Power of Mantras: Brainwave Entrainment</h3>
                            <p>The chanting of mantras is perhaps the most fundamental sound in Hinduism. A mantra is a sacred utterance, a syllable, word, or phrase believed to have spiritual and psychological power. The most basic of all is "Om", considered the sound of the universe.</p>
                            
                            <blockquote className="bg-white/5 border-white/10 p-8 rounded-2xl italic font-serif text-white/90">
                                <p>Sound, in Hindu philosophy, is not just a vibration. It is 'Shabda Brahman'—the divine, absolute reality in the form of sound.</p>
                            </blockquote>
                            
                            <p><strong>The Science:</strong> Modern neuroscience is beginning to understand what ancient rishis knew intuitively. The rhythmic, repetitive chanting of mantras can lead to a phenomenon called 'brainwave entrainment'. The brain's own electrical cycles start to synchronize with the rhythm of the chant, leading to relaxed, meditative, and creative states of mind.</p>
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
