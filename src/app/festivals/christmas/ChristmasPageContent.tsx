'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Utensils, Sparkles, MessageSquareQuote, TreePine } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/product-data";

const recipes = [
    { name: "Christmas Cake", link: "/recipes/christmas-cake" },
    { name: "Rum Cake", link: "/recipes/rum-cake" },
    { name: "Kerala Roast Chicken", link: "/recipes/kerala-roast-chicken" },
]

const pageSections = [
    { id: "overview", title: "Overview", icon: BookOpen },
    { id: "traditions", title: "Traditions", icon: Sparkles },
    { id: "recipes", title: "The Feast", icon: Utensils },
    { id: "prayers", title: "Hymns & Carols", icon: MessageSquareQuote },
];

export function ChristmasPageContent({ isSideNav = false, isContent = false }: { isSideNav?: boolean, isContent?: boolean }) {
    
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
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-8 text-white">A Story of Hope</h2>
                    <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                        <p>Christmas commemorates the birth of Jesus Christ, a central event for Christians that has evolved into a global cultural phenomenon. The message of Christmas is one of divine love, hope, and the arrival of peace for all humanity.</p>
                        <p>While rooted in the biblical narratives of Bethlehem and the Star of the East, modern Christmas is a time of warmth, family reunions, and the universal act of spreading goodwill through gifting and feasting.</p>
                    </div>
                </section>
                
                <section id="traditions" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-10 text-white">Festive Rituals</h2>
                    <div className="grid gap-6">
                        {[
                            { title: "The Christmas Tree", text: "An evergreen tree decorated with lights and ornaments, symbolizing eternal life and the star that guided the Wise Men." },
                            { title: "Midnight Mass", text: "A solemn and beautiful church service held on Christmas Eve to celebrate the moment of Christ's arrival." },
                            { title: "Gifting", text: "Inspired by the gifts of the Magi, the exchange of presents represents a tangible expression of love and appreciation." }
                        ].map((item, idx) => (
                            <div key={idx} className="p-8 bg-[#171D3A] rounded-[24px] border border-white/5 group hover:border-[#4FD1C5]/30 transition-all">
                                <h3 className="font-headline text-2xl text-[#4FD1C5] mb-4 font-bold">{item.title}</h3>
                                <p className="text-[#9AA1C0] leading-relaxed font-medium">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="recipes" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-8 text-white">The Christmas Table</h2>
                    <p className="mb-10 text-[#9AA1C0] text-lg font-medium">Across the world, Christmas is marked by rich, traditional flavors that define the season.</p>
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

                 <section id="prayers" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-10 text-white">Hymns & Carols</h2>
                    <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                        <CardHeader className="p-0 mb-6">
                            <CardTitle className="text-3xl font-bold text-[#E8A33D]">Silent Night</CardTitle>
                            <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">A LULLABY FOR THE WORLD</p>
                        </CardHeader>
                        <CardContent className="p-0">
                             <p className="text-xl font-serif italic text-white/90 leading-relaxed">"Silent night, holy night, All is calm, all is bright..."</p>
                            <p className="mt-6 text-[#9AA1C0] text-lg leading-relaxed font-medium">One of the most beloved Christmas carols, "Silent Night" beautifully captures the peace and serenity of the night Jesus was born.</p>
                        </CardContent>
                    </Card>
                </section>
            </article>
        );
    }
    
    return null;
}
