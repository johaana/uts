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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Embodiment of Devotion</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>Hanuman Jayanti celebrates the birth of Lord Hanuman, the mighty ape-god and central figure of the epic Ramayana. He is revered as the ultimate embodiment of 'Bhakti' (devotion), selfless service, and humility.</p>
                    <p>Born to the wind-god Vayu, Hanuman possesses extraordinary powers, yet his life is defined by his unwavering loyalty to Lord Rama. This day is a time for devotees to seek the courage and strength to overcome life's obstacles.</p>
                </div>
            </section>
        )
    },
    {
        id: "traditions",
        title: "Observances",
        icon: Sparkles,
        content: (
            <section className="space-y-12">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">A Day of Strength</h2>
                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium">
                   <p>Devotees flock to temples to offer special prayers and read the 'Hanuman Chalisa'. Idols are often anointed with vermilion (sindoor), symbolizing the deity's immense energy. The day is filled with the chanting of the Ramayana and devotional hymns.</p>
                   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-8">
                        <ProductCard product={products.handicraftsParadiseChowki} />
                        <ProductCard product={products.indianArtVillaThali} />
                        <ProductCard product={products.signamioDhoopStand} />
                    </div>
                </div>
            </section>
        )
    },
    {
        id: "philosophy",
        title: "Philosophy",
        icon: MessageSquareQuote,
        content: (
            <section className="space-y-12">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Ideal Devotee</h2>
                <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                    <CardHeader className="p-0 mb-6">
                        <CardTitle className="text-3xl font-bold text-[#E8A33D]">Sankat Mochan</CardTitle>
                        <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">REMOVER OF TROUBLES</p>
                    </CardHeader>
                    <CardContent className="p-0 text-[#9AA1C0] text-lg font-medium leading-relaxed">
                        <p>Hanuman represents the strength found in absolute surrender to the divine. His celebration is a reminder that with pure faith and selfless service, any challenge can be conquered.</p>
                    </CardContent>
                </Card>
            </section>
        )
    }
];

export function HanumanJayantiPageContent({ isContent = false }: { isContent?: boolean }) {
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
