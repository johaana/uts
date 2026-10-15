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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">A Journey of Faith</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>Ashadhi Ekadashi, also known as Devshayani Ekadashi, is one of the most significant and sacred days for the Warkari community. It marks the culmination of the 'Pandharpur Wari', a massive annual pilgrimage where hundreds of thousands of devotees walk for miles to reach the temple of Lord Vithoba in Pandharpur.</p>
                    <p>The day is believed to be when Lord Vishnu falls into a state of cosmic slumber on the celestial serpent, Shesha, marking the beginning of the four-month period known as 'Chaturmas'.</p>
                </div>
            </section>
        )
    },
    {
        id: "traditions",
        title: "The Wari",
        icon: Sparkles,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Great Procession</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                   <p>The highlight of the festival is the conclusion of the walking pilgrimage. Devotees carry palanquins ('palkhis') bearing the footprints of various saints, filling the air with the continuous chanting of "Vithal, Vithal." It is a powerful symbol of equality and collective devotion.</p>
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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Spiritual Observance</h2>
                <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                    <CardHeader className="p-0 mb-6">
                        <CardTitle className="text-3xl font-bold text-[#E8A33D]">Devshayani</CardTitle>
                        <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">THE DIVINE SLEEP</p>
                    </CardHeader>
                    <CardContent className="p-0 text-[#9AA1C0] text-lg font-medium leading-relaxed">
                        <p>This day signifies the beginning of a period of spiritual retreat. The fast observed on this day is believed to cleanse the body and soul, bestowing peace and liberation upon the devotee.</p>
                    </CardContent>
                </Card>
                 <div className="not-prose grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    <ProductCard product={products.handicraftsParadiseChowki} />
                    <ProductCard product={products.indianArtVillaThali} />
                    <ProductCard product={products.sandalwoodHavanCups} />
                </div>
            </section>
        )
    }
];

export function AshadhiEkadashiPageContent({ isContent = false }: { isContent?: boolean }) {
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
