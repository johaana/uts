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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Warrior and Poet</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>Guru Gobind Singh Jayanti celebrates the birth of the tenth Sikh Guru, a spiritual master, warrior, and philosopher. He was a pivotal figure who established the Khalsa and introduced the Five Ks—the articles of faith.</p>
                    <p>His life was dedicated to upholding justice and equality, fighting against oppression with immense courage and spiritual wisdom.</p>
                </div>
            </section>
        )
    },
    {
        id: "legacy",
        title: "Legacy",
        icon: Sparkles,
        content: (
            <section className="space-y-12">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Eternal Guru</h2>
                <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                    <CardHeader className="p-0 mb-6">
                        <CardTitle className="text-3xl font-bold text-[#E8A33D]">Guru Granth Sahib</CardTitle>
                        <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">LIVING SCRIPTURE</p>
                    </CardHeader>
                    <CardContent className="p-0 text-[#9AA1C0] text-lg font-medium leading-relaxed">
                        <p>Before his passing, Guru Gobind Singh declared the Guru Granth Sahib as the eternal living Guru. His Jayanti is marked by devotional hymns (kirtan) and processions (Nagar Kirtan) that celebrate his enduring teachings.</p>
                    </CardContent>
                </Card>
                 <div className="not-prose my-10 grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl">
                    <ProductCard product={products.bengalenThali8Inch} />
                    <ProductCard product={products.spillboxThali} />
                </div>
            </section>
        )
    }
];

export function GuruGobindSinghJayantiPageContent({ isContent = false }: { isContent?: boolean }) {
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

const pageSections = [
    { id: "overview", title: "Overview", icon: BookOpen },
    { id: "legacy", title: "Legacy", icon: Sparkles },
];
