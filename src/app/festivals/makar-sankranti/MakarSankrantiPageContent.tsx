'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Utensils, Sparkles, MessageSquareQuote } from "lucide-react";
import Link from "next/link";

const recipes = [
    { name: "Tilgul", link: "/recipes/tilgul" },
    { name: "Puran Poli", link: "/recipes/puran-poli" },
    { name: "Khichdi", link: "/recipes/khichdi" },
]

const pageContent = [
    {
        id: "overview",
        title: "Overview",
        icon: BookOpen,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Solar Milestone</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>Makar Sankranti is one of the few ancient Indian festivals observed according to solar cycles, marking the sun's celestial journey into the zodiac sign of Makara (Capricorn).</p>
                    <p>This transition, known as Uttarayana, is deeply significant as it heralds the end of the harsh winter and the beginning of longer, warmer days, symbolizing a period of enlightenment, peace, and prosperity.</p>
                </div>
            </section>
        )
    },
    {
        id: "traditions",
        title: "Traditions",
        icon: Sparkles,
        content: (
            <section className="space-y-10">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Kites and Community</h2>
                <div className="grid gap-6">
                    {[
                        { title: "Kite Flying", text: "In many parts of India, especially Gujarat, the sky is filled with colorful kites as people of all ages participate in friendly competitions." },
                        { title: "Holy Dips", text: "Taking a dip in holy rivers like the Ganga is considered auspicious, believed to wash away sins and bring a fresh start." },
                        { title: "Til-Gul Exchange", text: "Sweets made of sesame and jaggery are exchanged with the message: 'Eat sweet, speak sweet'." }
                    ].map((item, idx) => (
                        <div key={idx} className="p-8 bg-[#171D3A] rounded-[24px] border border-white/5">
                            <h3 className="font-headline text-2xl text-[#E8A33D] mb-4 font-bold">{item.title}</h3>
                            <p className="text-[#9AA1C0] leading-relaxed font-medium">{item.text}</p>
                        </div>
                    ))}
                </div>
            </section>
        )
    },
    {
        id: "recipes",
        title: "Foods",
        icon: Utensils,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Harvest Flavors</h2>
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

export function MakarSankrantiPageContent({ isContent = false }: { isContent?: boolean }) {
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
