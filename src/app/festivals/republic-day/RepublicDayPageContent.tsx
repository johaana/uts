'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Sparkles, Flag } from "lucide-react";

const pageContent = [
    {
        id: "overview",
        title: "Overview",
        icon: BookOpen,
        content: (
             <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">A Nation's Foundation</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>Republic Day honors the date on which the Constitution of India came into effect. While independence was achieved on August 15, 1947, it was on this historic day that India formally transitioned into a sovereign republic.</p>
                    <p>It is a day to celebrate the supreme law of the land, which ensures justice, liberty, equality, and fraternity for all citizens.</p>
                </div>
            </section>
        )
    },
    {
        id: "parade",
        title: "The Parade",
        icon: Flag,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Grand Procession</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>The centerpiece of the celebration is the grand parade in New Delhi. It showcases India's military might and cultural diversity through vibrant tableaus from every state and union territory.</p>
                    <p>The event culminates with a breathtaking airshow by the Indian Air Force, painting the sky in the colors of the national flag.</p>
                </div>
            </section>
        )
    },
    {
        id: "significance",
        title: "Significance",
        icon: Sparkles,
        content: (
            <section className="space-y-12">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">National Pride</h2>
                <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                    <CardHeader className="p-0 mb-6">
                        <CardTitle className="text-3xl font-bold text-[#E8A33D]">Unity in Diversity</CardTitle>
                        <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">PLURALISM</p>
                    </CardHeader>
                    <CardContent className="p-0 text-[#9AA1C0] text-lg font-medium leading-relaxed">
                        <p>Across the country, flag-hoisting ceremonies and cultural programs mark the day, reminding citizens of the cherished values of democracy and the collective journey of the nation.</p>
                    </CardContent>
                </Card>
            </section>
        )
    }
];

export function RepublicDayPageContent({ isContent = false }: { isContent?: boolean }) {
    const pageSections = pageContent.map(item => ({
        id: item.id,
        title: item.title,
        icon: item.icon,
    }));
    
    if (isContent) {
        return (
             <div className="space-y-24">
                {pageContent.map((section) => (
                    <div key={section.id} id={section.id} className="scroll-mt-24">
                        {section.content}
                    </div>
                ))}
            </div>
        )
    }

    return (
         <div className="p-8 border-l-4 border-[#E8A33D] bg-[#E8A33D]/5 rounded-r-[32px] text-left">
            <h2 className="font-headline text-2xl font-bold mb-8 text-white">In This Article</h2>
            <ul className="space-y-6">
                {pageSections.map(section => (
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
