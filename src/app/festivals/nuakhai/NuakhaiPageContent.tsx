'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Sparkles, Utensils } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/product-data";

const pageContent = [
    {
        id: "overview",
        title: "Overview",
        icon: BookOpen,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Welcoming the New Rice</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>Nuakhai, translating to 'new food', is a major agricultural festival in Western Odisha. It celebrates the arrival of the season's new rice, serving as a time of profound thanksgiving to deities and ancestors.</p>
                    <p>The festival reinforces family and social bonds, with communities returning to their native villages to participate in collective prayers for prosperity and a shared harvest meal.</p>
                </div>
            </section>
        )
    },
    {
        id: "traditions",
        title: "The Rituals",
        icon: Sparkles,
        content: (
            <section className="space-y-12">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Nine Colors</h2>
                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium">
                   <p>Associated with nine distinct colors, the festival involves a sequence of rituals starting from 'Beheren' (the announcement) to 'Juhar' (respect to elders). The main ritual is the offering of 'nua' (new rice) to the household deity.</p>
                   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-8">
                        <ProductCard product={products.handicraftsParadiseChowki} />
                        <ProductCard product={products.indianArtVillaThali} />
                        <ProductCard product={products.sandalwoodHavanCups} />
                    </div>
                </div>
            </section>
        )
    },
    {
        id: "significance",
        title: "Significance",
        icon: Utensils,
        content: (
            <section className="space-y-12">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Cultural Identity</h2>
                <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                    <CardHeader className="p-0 mb-6">
                        <CardTitle className="text-3xl font-bold text-[#E8A33D]">Nua Khay</CardTitle>
                        <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">GRATITUDE</p>
                    </CardHeader>
                    <CardContent className="p-0 text-[#9AA1C0] text-lg font-medium leading-relaxed">
                        <p>Nuakhai is a powerful symbol of Odia cultural identity. It underscores the agrarian roots of the region and the enduring importance of community, family, and the collective celebration of nature's bounty.</p>
                    </CardContent>
                </Card>
            </section>
        )
    }
];

export function NuakhaiPageContent({ isContent = false }: { isContent?: boolean }) {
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
