'use client';

import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Utensils, Sparkles, MessageSquareQuote, Sun } from "lucide-react";
import Link from "next/link";

const recipes = [
    { name: "Sakkarai Pongal", link: "/recipes/sakkarai-pongal" },
    { name: "Ven Pongal", link: "/recipes/ven-pongal" },
    { name: "Medu Vada", link: "/recipes/medu-vada" },
]

const pageSections = [
    { id: "overview", title: "Overview", icon: BookOpen },
    { id: "the-cycle", title: "The Four Days", icon: Sparkles },
    { id: "recipes", title: "Harvest Feast", icon: Utensils },
];

export function PongalPageContent({ isSideNav = false, isContent = false }: { isSideNav?: boolean, isContent?: boolean }) {
    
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
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-8 text-white">A Harvest of Gratitude</h2>
                    <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                        <p>Pongal, literally meaning 'to boil over', is the vibrant soul of Tamil culture. It is a heartfelt tribute to the Sun God (Surya) and the earth's bounty, marking the end of winter and the start of a new agricultural season.</p>
                        <p>Timed by the sun's journey northward, the festival brings communities together to celebrate abundance, prosperity, and the life-giving energy that sustains the land.</p>
                    </div>
                </section>
                
                <section id="the-cycle" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-10 text-white">The Four Days</h2>
                    <div className="grid gap-6">
                        {[
                            { title: "Bhogi Pongal", text: "A day for cleansing and renewal, where old items are discarded in a bonfire to welcome a fresh start." },
                            { title: "Surya Pongal", text: "The main day. Freshly harvested rice is cooked with milk and jaggery in a new earthen pot until it overflows." },
                            { title: "Mattu Pongal", text: "A day dedicated to honoring cattle, the farmer's closest ally. Animals are bathed, decorated, and fed." },
                            { title: "Kaanum Pongal", text: "A day for family reunions and social gatherings, strengthening the bonds of the community." }
                        ].map((item, idx) => (
                            <div key={idx} className="p-8 bg-[#171D3A] rounded-[24px] border border-white/5 group hover:border-[#4FD1C5]/30 transition-all">
                                <h3 className="font-headline text-2xl text-[#4FD1C5] mb-4 font-bold">{item.title}</h3>
                                <p className="text-[#9AA1C0] leading-relaxed font-medium">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="recipes" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-8 text-white">Sacred Flavors</h2>
                    <p className="mb-10 text-[#9AA1C0] text-lg font-medium">The Pongal dish is more than a meal; it is a powerful symbol of overflowing prosperity.</p>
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
