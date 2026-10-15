'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Utensils, Sparkles, MessageSquareQuote } from "lucide-react";
import Link from "next/link";

const recipes = [
    { name: "Karah Prasad", link: "/recipes/karah-prasad" },
    { name: "Langar Dal", link: "/recipes/langar-dal" },
    { name: "Aloo Gobi", link: "/recipes/aloo-gobi" },
]

const pageContent = [
    {
        id: "overview",
        title: "Overview",
        icon: BookOpen,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Founder's Light</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>Guru Nanak Jayanti, or Gurpurab, is one of the most sacred festivals in Sikhism. It honors the birth of Guru Nanak Dev Ji, the first Sikh Guru and the visionary founder of the faith.</p>
                    <p>His teachings emphasized the oneness of God ('Ik Onkar') and the inherent equality of all people, challenging the social barriers of his time through messages of peace and compassion.</p>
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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Communal Harmony</h2>
                <div className="grid gap-6">
                    {[
                        { title: "Nagar Kirtan", text: "A celebratory procession led by the Panj Pyare, carrying the Guru Granth Sahib through the community." },
                        { title: "Langar", text: "The tradition of a free community kitchen where people of all backgrounds sit together to share a meal, embodying equality." },
                        { title: "Akhand Path", text: "A continuous, forty-eight-hour non-stop reading of the holy scripture leading up to the festival." }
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
        title: "Recipes",
        icon: Utensils,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Sacred Flavors</h2>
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

export function GuruNanakJayantiPageContent({ isContent = false }: { isContent?: boolean }) {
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
