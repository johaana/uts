'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Sparkles, MessageSquareQuote } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/product-data";

const pageContent = [
    {
        id: "story",
        title: "The Story",
        icon: BookOpen,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The God of Victory</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>Thaipusam is a vibrant and powerful day dedicated to Lord Murugan, the Hindu god of war, victory, and wisdom. The festival commemorates the divine gift of the 'Vel' (spear) bestowed by Goddess Parvati to vanquish evil.</p>
                    <p>The festival is more than just a mythological reenactment. It is a deeply personal journey of penance and thanksgiving, where the power of human faith is made breathtakingly visible.</p>
                </div>
            </section>
        )
    },
    {
        id: "ritual",
        title: "The Ritual",
        icon: Sparkles,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Kavadi Aattam</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                   <p>The central ritual is the 'Kavadi Aattam' or 'Burden Dance'. Devotees carry a physical burden on a pilgrimage, often piercing their skin with silver skewers in a stunning trance-like display of devotion and physical sacrifice.</p>
                </div>
            </section>
        )
    },
    {
        id: "meaning",
        title: "The Meaning",
        icon: MessageSquareQuote,
        content: (
            <section className="space-y-12">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Sacrifice & Purification</h2>
                <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                    <CardHeader className="p-0 mb-6">
                        <CardTitle className="text-3xl font-bold text-[#E8A33D]">Faith over Pain</CardTitle>
                        <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">SPIRITUAL ASCENT</p>
                    </CardHeader>
                    <CardContent className="p-0 text-[#9AA1C0] text-lg font-medium leading-relaxed">
                        <p>To the devotee, the physical pain is a way to "mortify the flesh," to submerge the ego and cleanse the soul. It is a powerful reminder that faith can conquer all physical fear and pain.</p>
                    </CardContent>
                </Card>
                 <div className="not-prose my-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    <ProductCard product={products.indianArtVillaThali} />
                    <ProductCard product={products.signamioDhoopStand} />
                    <ProductCard product={products.sandalwoodHavanCups} />
                </div>
            </section>
        )
    }
];

export function ThaipusamPageContent({ isContent = false }: { isContent?: boolean }) {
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
