'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Utensils, Sparkles, MessageSquareQuote } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/product-data";

const pageContent = [
    {
        id: "overview",
        title: "Overview",
        icon: BookOpen,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Promise of Prosperity</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>Akshaya Tritiya is revered as one of the most auspicious and powerful days in the Hindu calendar. The very name of the festival holds its promise: 'Akshaya' in Sanskrit means 'never diminishing', 'imperishable', or 'eternal'.</p>
                    <p>The day is believed to be imbued with a unique divine energy that ensures that any venture started, any investment made, or any act of charity performed on this day will be blessed with everlasting prosperity and success. It is a day that is free from all malefic effects, a perfect celestial alignment for new beginnings.</p>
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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">How to Observe the Day</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>One of the most popular traditions is buying gold, as it is believed to symbolize wealth and is thought to never diminish if purchased on this day. The day is also considered perfect for starting new businesses or construction projects.</p>
                </div>
                 <div className="not-prose my-10 grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl">
                    <ProductCard product={products.solimoThali} />
                    <ProductCard product={products.bengalenThali6Inch} />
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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Auspicious Flavors</h2>
                <p className="text-[#9AA1C0] text-lg font-medium">Foods prepared on Akshaya Tritiya are typically simple, pure, and often yellow or white in color, symbolizing prosperity.</p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
                   <Link href="/recipes/sakkarai-pongal">
                        <Card className="bg-[#171D3A] border-white/5 hover:border-[#E8A33D]/40 transition-all shadow-lg">
                            <CardContent className="p-10 flex items-center justify-center min-h-[120px]">
                                <h3 className="font-headline text-xl font-bold text-center text-white">Sweet Pongal</h3>
                            </CardContent>
                        </Card>
                    </Link>
                    <Link href="/recipes/payasam">
                        <Card className="bg-[#171D3A] border-white/5 hover:border-[#E8A33D]/40 transition-all shadow-lg">
                            <CardContent className="p-10 flex items-center justify-center min-h-[120px]">
                                <h3 className="font-headline text-xl font-bold text-center text-white">Payasam</h3>
                            </CardContent>
                        </Card>
                    </Link>
                </div>
            </section>
        )
    },
    {
        id: "chants",
        title: "Chants",
        icon: MessageSquareQuote,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Mantras</h2>
                <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                    <CardHeader className="p-0 mb-6">
                        <CardTitle className="text-3xl font-bold text-[#E8A33D]">Lakshmi Mantra</CardTitle>
                        <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">INVOKING ABUNDANCE</p>
                    </CardHeader>
                    <CardContent className="p-0">
                        <p className="text-xl font-serif italic text-white/90 leading-relaxed">"Om Shreem Hreem Shreem Kamale Kamalalaye Praseed Praseed, Om Shreem Hreem Shreem Mahalakshmaye Namah"</p>
                        <p className="mt-6 text-[#9AA1C0] text-lg leading-relaxed font-medium">Chanting mantras dedicated to Goddess Lakshmi is a common practice to invite prosperity into the home.</p>
                    </CardContent>
                </Card>
            </section>
        )
    }
];

export function AkshayaTritiyaPageContent({ isContent = false }: { isContent?: boolean }) {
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
