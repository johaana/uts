import type { Metadata } from 'next';
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Utensils, Sparkles, MessageSquareQuote, Leaf, Wind, Droplets, ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { ShareButtons } from "@/components/ShareButtons";
import { RelatedContent, RelatedItem } from "@/components/RelatedContent";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/product-data";
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import Image from 'next/image';
import placeholderImages from '@/app/lib/placeholder-images.json';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: "Holi: The Festival of Colors | Cultural Intelligence Hub",
  description: "Discover the exuberant celebration of Holi. Learn about the victory of Prahlada, the ritual of Holika Dahan, and the vibrant traditions of the Festival of Colors.",
  openGraph: {
    images: [{ url: placeholderImages.holi.url, width: 1200, height: 800, alt: 'Holi Celebration' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: [placeholderImages.holi.url],
  }
};

const recipes = [
    { name: "Gujiya", link: "/recipes/gujiya" },
    { name: "Thandai", link: "/recipes/thandai" },
    { name: "Ras Malai", link: "/recipes/ras-malai" },
    { name: "Malpua", link: "/recipes/malpua" },
]

const relatedContent: RelatedItem[] = [
    {
        slug: "guide-to-natural-holi-colors",
        title: "A Guide to Natural Holi Colors",
        image: "https://i.postimg.cc/gkXKTrQ8/organic-holi-colours.webp",
        type: "Blog",
        link: "/blog/guide-to-natural-holi-colors",
        hint: "holi colors"
    },
    {
        slug: "thandai",
        title: "Thandai Recipe",
        image: "https://i.postimg.cc/Y04CQqLL/Thandai.webp",
        type: "Recipe",
        link: "/recipes/thandai",
        hint: "holi drink"
    },
    {
        slug: "holika-dahan",
        title: "Holika Dahan",
        image: "https://i.postimg.cc/qBzWPvvf/holika-dahan.webp",
        type: "Festival",
        link: "/festivals/holika-dahan",
        hint: "bonfire festival"
    }
];

const pageSections = [
    { id: "overview", title: "Overview", icon: BookOpen },
    { id: "traditions", title: "Traditions", icon: Sparkles },
    { id: "recipes", title: "Sacred Flavors", icon: Utensils },
    { id: "chants", title: "Chants", icon: MessageSquareQuote },
    { id: "eco-friendly", title: "Sustainability", icon: Leaf },
];

export default function HoliPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <main className="py-12 md:py-20">
                <div className="container mx-auto px-6 max-w-6xl space-y-16">
                    
                    {/* EDITORIAL HEADER CARD */}
                    <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none animate-in fade-in duration-700">
                        <div className="flex flex-col lg:flex-row items-stretch">
                            <div className="lg:w-[45%] relative min-h-[400px]">
                                <Image 
                                    src={placeholderImages.holi.url} 
                                    fill 
                                    className="object-cover" 
                                    alt="Holi Celebration"
                                    data-ai-hint="holi celebration"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#E94368]/30 text-[#E94368] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Cultural Festival</Badge>
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Lunar Transition</Badge>
                                    </div>
                                    <h1 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter text-white leading-none">Holi</h1>
                                    <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium">
                                        The Festival of Colors. An exuberant celebration of love, spring, and the triumph of the human spirit over adversity.
                                    </p>
                                </div>
                                
                                <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <ShieldCheck className="w-5 h-5 text-[#4FD1C5]" />
                                        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#4FD1C5]">Verified Records</span>
                                    </div>
                                    <Link href="/date-intelligence">
                                        <Button variant="ghost" className="text-white uppercase font-bold text-[10px] tracking-widest hover:bg-white/5">
                                            Check Live Date <ArrowRight className="ml-2 w-4 h-4" />
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <div className="grid md:grid-cols-12 gap-12 items-start">
                        <aside className="hidden md:block md:col-span-4 lg:col-span-3">
                            <div className="sticky top-28">
                                <div className="p-8 border-l-4 border-[#E94368] bg-[#E94368]/5 rounded-r-[32px] text-left">
                                    <h2 className="font-headline text-2xl font-bold mb-8 text-white">In This Article</h2>
                                    <ul className="space-y-6">
                                        {pageSections.map(section => (
                                            <li key={section.id}>
                                                <a href={`#${section.id}`} className="flex items-center gap-3 text-[#9AA1C0] hover:text-white transition-colors group">
                                                    <section.icon className="w-5 h-5 text-[#E94368] group-hover:scale-110 transition-transform" />
                                                    <span className="font-bold uppercase tracking-widest text-[10px]">{section.title}</span>
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </aside>
                        
                        <main className="md:col-span-8 lg:col-span-9 space-y-16">
                            <article className="space-y-16 text-left">
                                <section id="overview" className="scroll-mt-24">
                                    <div className="space-y-8 prose max-w-none text-[#9AA1C0] text-lg leading-relaxed font-medium">
                                        <p className="text-2xl font-serif italic text-white/90 border-l-4 border-[#E94368] pl-8 py-2">
                                            An exuberant festival of love and spring, where social barriers dissolve in a riot of color. Holi celebrates the victory of devotion over evil.
                                        </p>
                                        <p>Holi, the world-renowned Festival of Colors, is a day when social norms are joyfully suspended. People from all walks of life come together to douse each other in vibrant powders ('gulal') and colored water.</p>
                                        <p>The festival is rooted in the legend of Prahlada and Holika, where the victory of devotion and righteousness over tyranny is commemorated with the Holika Dahan bonfire. Beyond the myths, Holi is a festival of forgiveness and a celebration of universal brotherhood.</p>
                                    </div>
                                </section>
                                
                                <section id="traditions" className="scroll-mt-24">
                                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-10 text-white">The Experience</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        {[
                                            { icon: Wind, title: "Holika Dahan", text: "A sacred bonfire lit on the eve of Holi to signify the destruction of inner evils and the victory of truth." },
                                            { icon: Droplets, title: "The Color Play", text: "A vibrant public frolic where communities douse each other in pigments, erasing social boundaries for a day." }
                                        ].map((item, idx) => (
                                            <Card key={idx} className="p-10 border-none bg-[#171D3A] rounded-[32px] text-left space-y-4 shadow-xl">
                                                <item.icon className="w-10 h-10 text-[#E94368]"/>
                                                <h4 className="font-headline text-2xl font-bold text-white">{item.title}</h4>
                                                <p className="text-[#9AA1C0] text-sm leading-relaxed font-medium">{item.text}</p>
                                            </Card>
                                        ))}
                                    </div>
                                </section>

                                <section id="recipes" className="scroll-mt-24">
                                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-8 text-white">Holi Delicacies</h2>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                        {recipes.map(recipe => (
                                           <Link href={recipe.link} key={recipe.name}>
                                                <Card className="bg-[#171D3A] border-white/5 overflow-hidden h-full hover:border-[#E8A33D]/40 transition-all hover:-translate-y-1 shadow-lg">
                                                    <CardContent className="p-8 flex items-center justify-center min-h-[120px]">
                                                        <h3 className="font-headline text-xl font-bold text-center text-white">{recipe.name}</h3>
                                                    </CardContent>
                                                </Card>
                                            </Link>
                                        ))}
                                    </div>
                                </section>

                                <section id="eco-friendly" className="scroll-mt-24">
                                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-10 text-white">The Sustainable Holi</h2>
                                    <div className="max-w-4xl grid gap-8">
                                        <div className="p-10 bg-[#4FD1C5]/5 border-l-4 border-[#4FD1C5] rounded-r-[32px] space-y-4">
                                            <h4 className="font-bold text-2xl text-white">Natural Gulal</h4>
                                            <p className="text-[#9AA1C0] leading-relaxed font-medium">Make your own safe, skin-loving colors at home. Use turmeric for yellow, beetroot for magenta, and hibiscus for red. This honors the herbal roots of the festival.</p>
                                        </div>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                            <ProductCard product={products.phoolHoliColours} />
                                            <ProductCard product={products.rangoliPowder} />
                                        </div>
                                    </div>
                                </section>
                            </article>
                            <ShareButtons title="Holi: The Festival of Colors" />
                            <RelatedContent items={relatedContent} />
                        </main>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
