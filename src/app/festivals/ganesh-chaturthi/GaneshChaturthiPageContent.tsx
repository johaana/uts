
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Utensils, Sparkles, MessageSquareQuote, Leaf, CalendarDays } from "lucide-react";
import Link from "next/link";
import { products } from "@/lib/product-data";
import { ProductCard } from "@/components/ProductCard";

const recipes = [
    { name: "Modak", link: "/recipes/modak" },
    { name: "Puran Poli", link: "/recipes/puran-poli" },
    { name: "Ladoo", link: "/recipes/ladoo" },
]

const pageSections = [
    { id: "overview", title: "Overview", icon: BookOpen },
    { id: "traditions", title: "Rituals", icon: Sparkles },
    { id: "recipes", title: "Sacred Offerings", icon: Utensils },
    { id: "aartis", title: "Devotion", icon: MessageSquareQuote },
    { id: "eco-friendly", title: "Sustainability", icon: Leaf },
];

export function GaneshChaturthiPageContent({ isSideNav = false, isContent = false }: { isSideNav?: boolean, isContent?: boolean }) {
    
    if (isSideNav) {
        return (
            <div className="p-8 border-l-4 border-[#E8A33D] bg-[#E8A33D]/5 rounded-r-[32px] text-left">
                <h2 className="font-headline text-2xl font-bold mb-8 text-white">In This Article</h2>
                <ul className="space-y-6">
                    {pageSections.map(section => (
                        <li key={section.id}>
                            <a href={`#${section.id}`} className="flex items-center gap-3 text-[#9AA1C0] hover:text-white transition-colors group">
                                <section.icon className="w-5 h-5 text-[#E8A33D] group-hover:scale-110 transition-transform" />
                                <span className="font-bold uppercase tracking-widest text-[10px]">{section.title}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        );
    }

    if (isContent) {
        return (
            <article className="space-y-16 text-left">
                <section id="overview" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-8 text-white">The Divine Advent</h2>
                    <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                        <p>Ganesh Chaturthi celebrates the birth of Lord Ganesha, the elephant-headed son of Shiva and Parvati. Revered as the god of wisdom, prosperity, and good fortune, Ganesha is the 'Vighnaharta'—the remover of all obstacles.</p>
                        <p>The festival traditionally lasts ten days, beginning with the installation of beautifully crafted clay idols. Devotees worship the deity with prayers, music, and his favorite treat, the modak. The celebration culminates in a grand procession for the immersion of the idol, symbolizing Ganesha's return to his celestial abode while carrying away the problems of his devotees.</p>
                    </div>
                </section>

                <section id="traditions" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-10 text-white">Rituals & Traditions</h2>
                    <div className="grid gap-6">
                        {[
                            { title: "Pranapratishtha", text: "The ritual of invoking life into the idol. A priest chants mantras as the deity is ceremonially welcomed into the home or public pandal." },
                            { title: "Gauri Avahan", text: "In many traditions, Goddess Gauri (Parvati) is welcomed mid-festival, celebrating the sacred homecoming of the mother to join her son." },
                            { title: "Shodashopachara", text: "The sixteen-fold puja performed daily, involving offerings of flowers, incense, lamps, and various traditional delicacies." }
                        ].map((ritual, idx) => (
                            <div key={idx} className="p-8 bg-[#171D3A] rounded-[24px] border border-white/5 group hover:border-[#4FD1C5]/30 transition-all">
                                <h3 className="font-headline text-2xl text-[#4FD1C5] mb-4 font-bold">{ritual.title}</h3>
                                <p className="text-[#9AA1C0] leading-relaxed font-medium">{ritual.text}</p>
                            </div>
                        ))}
                    </div>
                    
                    <div className="not-prose my-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        <ProductCard product={products.ganpatiDecorStand} />
                        <ProductCard product={products.rajasthanKraftToran} />
                        <ProductCard product={products.ganeshPujaKit} />
                    </div>
                </section>
                
                <section id="recipes" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-8 text-white">Sacred Offerings</h2>
                    <p className="mb-10 text-[#9AA1C0] text-lg font-medium">No Ganesh Chaturthi is complete without the aroma of steamed modaks.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {recipes.map(recipe => (
                           <Link href={recipe.link} key={recipe.name}>
                                <Card className="bg-[#171D3A] border-white/5 overflow-hidden h-full hover:border-[#E8A33D]/40 transition-all hover:-translate-y-1 shadow-lg">
                                    <CardContent className="p-10 flex items-center justify-center min-h-[140px]">
                                        <h3 className="font-headline text-xl font-bold text-center text-white">{recipe.name}</h3>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))}
                    </div>
                </section>

                 <section id="aartis" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-10 text-white">Devotional Aartis</h2>
                    <Card className="bg-white/5 border-white/10 p-8 md:p-12 rounded-[32px]">
                        <CardHeader className="p-0 mb-6">
                            <CardTitle className="text-3xl font-bold text-[#E8A33D]">Sukhkarta Dukhharta</CardTitle>
                            <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">THE ULTIMATE HYMN</p>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="prose prose-sm max-w-none text-white/90 text-lg italic leading-relaxed">
                                <p>Sukhkarta Dukhharta Varta Vighnachi, <br />
                                Nurvi Purvi Prem Krupa Jayachi...</p>
                            </div>
                        </CardContent>
                    </Card>
                </section>

                 <section id="eco-friendly" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-10 text-white text-center">A Green Ganesha</h2>
                    <div className="space-y-12">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            <ProductCard product={products.ecoFriendlyGanesha} />
                            <ProductCard product={products.tiedRibbonsGanesha} />
                            <ProductCard product={products.saudeepMittiGanesh} />
                        </div>
                    </div>
                </section>
            </article>
        );
    }
    
    return null;
}
