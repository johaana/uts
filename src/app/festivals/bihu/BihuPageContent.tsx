'use client';

import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Utensils, Sparkles, Music } from "lucide-react";
import Link from "next/link";

const recipes = [
    { name: "Pitha", link: "/recipes/pitha" },
    { name: "Laru", link: "/recipes/laru" },
    { name: "Fish Curry", link: "/recipes/fish-curry" },
]

const pageSections = [
    { id: "overview", title: "Overview", icon: BookOpen },
    { id: "the-cycle", title: "The Three Bihus", icon: Sparkles },
    { id: "recipes", title: "Assamese Flavors", icon: Utensils },
];

export function BihuPageContent({ isSideNav = false, isContent = false }: { isSideNav?: boolean, isContent?: boolean }) {
    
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
        )
    }

    if (isContent) {
        return (
            <article className="space-y-16 text-left">
                <section id="overview" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-8 text-white">The Heartbeat of Assam</h2>
                    <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                        <p>Bihu is the quintessential cultural event of Assam, a set of three distinct yet interconnected festivals that mirror the rhythm of the land and its agricultural cycles.</p>
                        <p>It is a celebration of fertility, gratitude, and the enduring resilience of the human spirit, expressed through vibrant energetic war dances, soulful folk songs, and the communal warmth of traditional feasts.</p>
                    </div>
                </section>
                
                <section id="the-cycle" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-10 text-white">The Seasonal Cycle</h2>
                    <div className="grid gap-6">
                        {[
                            { title: "Rongali Bihu (Bohag Bihu)", text: "Celebrated in mid-April, marking the Assamese New Year and the arrival of spring. A time of immense joy and the vibrant Bihu dance." },
                            { title: "Kongali Bihu (Kati Bihu)", text: "Observed in mid-October, a more somber and reflective festival where lamps are lit to protect the maturing crops." },
                            { title: "Bhogali Bihu (Magh Bihu)", text: "Celebrated in mid-January, marking the end of the harvesting season with grand community feasts and bonfires." }
                        ].map((item, idx) => (
                            <div key={idx} className="p-8 bg-[#171D3A] rounded-[24px] border border-white/5 group hover:border-[#4FD1C5]/30 transition-all">
                                <h3 className="font-headline text-2xl text-[#4FD1C5] mb-4 font-bold">{item.title}</h3>
                                <p className="text-[#9AA1C0] leading-relaxed font-medium">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="recipes" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-8 text-white">Traditional Tastes</h2>
                    <p className="mb-10 text-[#9AA1C0] text-lg font-medium">Savor the authentic flavors of Assam, where rice and coconut take center stage in festive offerings.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {recipes.map(recipe => (
                           <Link href={recipe.link} key={recipe.name}>
                                <Card className="bg-[#171D3A] border-white/5 overflow-hidden h-full hover:border-[#E8A33D]/40 transition-all hover:-translate-y-1 shadow-lg">
                                    <CardContent className="p-10 flex items-center justify-center min-h-[120px]">
                                        <h3 className="font-headline text-xl font-bold text-center text-white">{recipe.name}</h3>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))}
                    </div>
                </section>
            </article>
        );
    }
    
    return null;
}
