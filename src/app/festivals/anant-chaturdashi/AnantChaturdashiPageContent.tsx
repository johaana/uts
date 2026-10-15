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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">A Day of Visarjan</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>Anant Chaturdashi is most famously known as the final day of the 10-day long Ganesh Chaturthi festival. On this day, the idols of Lord Ganesha that were installed in homes and public pandals are taken in grand processions for immersion, or 'visarjan', in a nearby body of water.</p>
                    <p>The streets come alive with music, dance, and chants of "Ganpati Bappa Morya, Pudhchya Varshi Lavkar Ya" (O Lord Ganesha, come again soon next year). It's a vibrant and emotional farewell to the beloved deity, symbolizing his return to his celestial abode.</p>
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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Worship of Lord Vishnu</h2>
                <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                    <CardHeader className="p-0 mb-6">
                        <CardTitle className="text-3xl font-bold text-[#E8A33D]">The Endless Lord</CardTitle>
                        <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">ETERNAL DEVOTION</p>
                    </CardHeader>
                    <CardContent className="p-0 text-[#9AA1C0] text-lg font-medium leading-relaxed">
                        <p>The day is also dedicated to the worship of Lord Vishnu in his 'Ananta' (endless or eternal) form. Devotees observe a fast and tie a sacred thread called 'Ananta Sutra' on their wrists, chanting prayers to Lord Vishnu for protection and prosperity.</p>
                    </CardContent>
                </Card>
                 <div className="not-prose grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    <ProductCard product={products.ecoFriendlyGanesha} />
                    <ProductCard product={products.saudeepMittiGanesh} />
                    <ProductCard product={products.tiedRibbonsGanesha} />
                </div>
            </section>
        )
    }
];

export function AnantChaturdashiPageContent({ isContent = false }: { isContent?: boolean }) {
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
