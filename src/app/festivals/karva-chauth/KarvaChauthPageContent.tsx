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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">A Vow of Love and Sacrifice</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>Karva Chauth is a deeply emotional festival where married women observe a day-long fast, from sunrise to moonrise, for the long life and prosperity of their husbands.</p>
                    <p>It is a beautiful testament to the sacred bond of marriage, evolving into a symbol of mutual respect where many modern couples observe the fast together. The name refers to the earthen pot (Karva) used for the offering on the fourth day (Chauth) after the full moon.</p>
                </div>
            </section>
        )
    },
    {
        id: "traditions",
        title: "The Ritual",
        icon: Sparkles,
        content: (
            <section className="space-y-10">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Moonrise Vigil</h2>
                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium">
                   <p>The day begins before dawn with 'Sargi', a meal prepared with love. Women dress in vibrant bridal attire and gather to narrate the story of Karva Chauth. The fast is broken only after the moon is sighted through a sieve, followed by a prayer for the family's well-being.</p>
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8">
                        <ProductCard product={products.craftsWorldKarwaThali} />
                        <ProductCard product={products.tiedRibbonsKarwaThali} />
                    </div>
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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">A Celebration of Bonding</h2>
                <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                    <CardHeader className="p-0 mb-6">
                        <CardTitle className="text-3xl font-bold text-[#E94368]">Devotion and Care</CardTitle>
                        <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">MARITAL RESOLVE</p>
                    </CardHeader>
                    <CardContent className="p-0 text-[#9AA1C0] text-lg font-medium leading-relaxed">
                        <p>Karva Chauth is more than a ritual; it is a physical testament to a wife's prayers and commitment. It reinforces the foundation of the family and serves as a day for couples to celebrate their shared journey and mutual devotion.</p>
                    </CardContent>
                </Card>
            </section>
        )
    }
];

export function KarvaChauthPageContent({ isContent = false }: { isContent?: boolean }) {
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
        <div className="p-8 border-l-4 border-[#E94368] bg-[#E94368]/5 rounded-r-[32px] text-left">
            <h2 className="font-headline text-2xl font-bold mb-8 text-white">In This Article</h2>
            <ul className="space-y-6">
                {pageContent.map(section => (
                    <li key={section.id}>
                        <a href={`#${section.id}`} className="flex items-center gap-3 text-[#9AA1C0] hover:text-white transition-colors group">
                            <section.icon className="w-5 h-5 text-[#E94368] group-hover:scale-110 transition-transform" />
                            <span className="font-bold uppercase tracking-widest text-[10px]">{section.title}</span>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}
