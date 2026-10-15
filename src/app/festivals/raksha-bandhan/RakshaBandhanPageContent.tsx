'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Utensils, Sparkles, MessageSquareQuote, Shield } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/product-data";

const recipes = [
    { name: "Kaju Katli", link: "/recipes/kaju-katli" },
    { name: "Besan Ladoo", link: "/recipes/ladoo" },
    { name: "Coconut Barfi", link: "/recipes/coconut-barfi" },
]

const pageSections = [
    { id: "overview", title: "Overview", icon: BookOpen },
    { id: "traditions", title: "Traditions", icon: Sparkles },
    { id: "recipes", title: "Sacred Flavors", icon: Utensils },
    { id: "chants", title: "Sacred Vows", icon: MessageSquareQuote },
];

export function RakshaBandhanPageContent({ isSideNav = false, isContent = false }: { isSideNav?: boolean, isContent?: boolean }) {
    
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
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-8 text-white">More Than a Thread</h2>
                    <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                        <p>Raksha Bandhan, meaning 'the bond of protection', celebrates the profound relationship between siblings. It is centered around the 'rakhi', a sacred thread tied by a sister around her brother's wrist.</p>
                        <p>The festival's roots pre-date history, finding expression in legends like that of Krishna and Draupadi. It is a reaffirmation of a connection that has weathered childhood and time, transcending blood relations to become a universal symbol of care and loyalty.</p>
                    </div>
                </section>
                
                <section id="traditions" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-10 text-white">Key Rituals</h2>
                    <div className="grid gap-6">
                        {[
                            { title: "Tying the Rakhi", text: "A sister ties the thread while chanting a prayer for her brother's long life and happiness." },
                            { title: "The Brother's Vow", text: "The brother presents a gift and takes a solemn vow to protect his sister from harm for all his life." },
                            { title: "Sweets Exchange", text: "The exchange of festive treats, marking the sweetness and joy of the sibling bond." }
                        ].map((item, idx) => (
                            <div key={idx} className="p-8 bg-[#171D3A] rounded-[24px] border border-white/5 group hover:border-[#4FD1C5]/30 transition-all">
                                <h3 className="font-headline text-2xl text-[#4FD1C5] mb-4 font-bold">{item.title}</h3>
                                <p className="text-[#9AA1C0] leading-relaxed font-medium">{item.text}</p>
                            </div>
                        ))}
                    </div>
                    
                    <div className="not-prose my-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        <ProductCard product={products.haldiramKajuKatli} />
                        <ProductCard product={products.radiksaThermoFlask} />
                    </div>
                </section>

                <section id="recipes" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-8 text-white">Sacred Flavors</h2>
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

                 <section id="chants" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-10 text-white">Sacred Vows</h2>
                    <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                        <CardHeader className="p-0 mb-6">
                            <CardTitle className="text-3xl font-bold text-[#E8A33D]">Raksha Sutra</CardTitle>
                            <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">THE PROTECTIVE CHANT</p>
                        </CardHeader>
                        <CardContent className="p-0">
                             <p className="text-xl font-serif italic text-white/90 leading-relaxed">"Yena baddho Baliraja danavendro mahabalah, tena twam anubadhnami rakshe ma chala ma chala."</p>
                            <p className="mt-6 text-[#9AA1C0] text-lg leading-relaxed font-medium">Invoking the same protective power that bound King Bali, this ancient mantra seeks unwavering protection for the brother.</p>
                        </CardContent>
                    </Card>
                </section>
            </article>
        );
    }
    
    return null;
}
