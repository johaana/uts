'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Sparkles, MessageSquareQuote } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/product-data";

const pageContent = [
    {
        id: "overview",
        title: "Overview",
        icon: BookOpen,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">An Ancient Gathering</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>Long before the now-famous Thrissur Pooram, there was Arattupuzha Pooram, the oldest and most magnificent temple festival in Kerala. With a history stretching back over 1,400 years, this grand spectacle is rightfully called 'Devamela'—an assembly of the gods.</p>
                    <p>The festival is held at the Sree Sastha Temple in Arattupuzha and is the culmination of a week-long celebration. It is believed that on the final day, 108 deities from various temples gather to pay their respects to the presiding deity, Lord Ayyappan.</p>
                </div>
            </section>
        )
    },
    {
        id: "traditions",
        title: "The Assembly",
        icon: Sparkles,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Elephants & Percussion</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                   <p>The final day of the festival is a sensory explosion. The main event features a grand procession of nearly 70 majestically caparisoned elephants, each representing a different deity. The air is filled with the powerful and hypnotic rhythm of the 'panchavadyam', a traditional temple orchestra.</p>
                </div>
            </section>
        )
    },
    {
        id: "significance",
        title: "Significance",
        icon: MessageSquareQuote,
        content: (
            <section className="space-y-12">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">A Living Heritage</h2>
                <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                    <CardHeader className="p-0 mb-6">
                        <CardTitle className="text-3xl font-bold text-[#E8A33D]">Preserving Tradition</CardTitle>
                        <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">ANCIENT ROOTS</p>
                    </CardHeader>
                    <CardContent className="p-0 text-[#9AA1C0] text-lg font-medium leading-relaxed">
                        <p>Arattupuzha Pooram is a vital part of Kerala's living heritage. Unlike many festivals that have been modernized, it retains its ancient rituals and traditional purity. It offers a rare and authentic glimpse into the state's rich temple culture.</p>
                    </CardContent>
                </Card>
                 <div className="not-prose grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    <ProductCard product={products.rajasthanKraftToran} />
                    <ProductCard product={products.handicraftsParadiseChowki} />
                    <ProductCard product={products.indianArtVillaThali} />
                </div>
            </section>
        )
    }
];

export function ArattupuzhaPooramPageContent({ isContent = false }: { isContent?: boolean }) {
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
