'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Utensils, Sparkles, MessageSquareQuote } from "lucide-react";
import Link from "next/link";

const recipes = [
    { name: "Shrikhand", link: "/recipes/shrikhand" },
    { name: "Puran Poli", link: "/recipes/puran-poli" },
    { name: "Kothimbir Vadi", link: "/recipes/kothimbir-vadi" },
]

const pageContent = [
    {
        id: "overview",
        title: "Overview",
        icon: BookOpen,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Auspicious Beginnings</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>Gudi Padwa, celebrated primarily in Maharashtra, marks the vibrant arrival of spring and the dawn of the Hindu New Year. It is considered exceptionally auspicious, believed to be the day on which Lord Brahma created the universe.</p>
                    <p>The 'Gudi' is the festival's most iconic element—a special flag hoisted outside homes as a symbol of victory and a divine protector against evil.</p>
                </div>
            </section>
        )
    },
    {
        id: "traditions",
        title: "Traditions",
        icon: Sparkles,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Hoisting</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                   <p>A bright cloth is tied to a bamboo stick, along with sugar crystals, neem leaves, and mango leaves, topped with an inverted silver or copper pot. This Gudi represents the triumphant return of Lord Rama and the legacy of the Maratha empire.</p>
                </div>
            </section>
        )
    },
    {
        id: "recipes",
        title: "Recipes",
        icon: Utensils,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Festive Feast</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {recipes.map(recipe => (
                       <Link href={recipe.link} key={recipe.name}>
                            <Card className="bg-[#171D3A] border-white/5 hover:border-[#E8A33D]/40 transition-all shadow-lg">
                                <CardContent className="p-10 flex items-center justify-center min-h-[120px]">
                                    <h3 className="font-headline text-xl font-bold text-center text-white">{recipe.name}</h3>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            </section>
        )
    }
];

export function GudiPadwaPageContent({ isContent = false }: { isContent?: boolean }) {
    if (isContent) {
        return (
             <div className="space-y-24">
                {pageContent.map((section) => (
                    <div key={section.id} id={section.id} className="scroll-mt-24">
                        {section.content}
                    </div>
                ))}
            </div>
        );
    }

    return (
        <div className="p-8 border-l-4 border-[#E8A33D] bg-[#E8A33D]/5 rounded-r-[32px] text-left">
            <h2 className="font-headline text-2xl font-bold mb-8 text-white">In This Article</h2>
            <ul className="space-y-6">
                {pageContent.map(section => (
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
