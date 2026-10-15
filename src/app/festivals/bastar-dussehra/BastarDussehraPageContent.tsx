'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Sparkles, MessageSquareQuote } from "lucide-react";

const pageContent = [
    {
        id: "overview",
        title: "Overview",
        icon: BookOpen,
        content: (
             <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Longest Celebration</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>Bastar Dussehra is a unique and spectacular event dedicated to Goddess Danteshwari, the presiding deity of the Bastar region. Famously known as the world's longest festival, its celebrations span over an incredible 75 days.</p>
                    <p>The festival dates back to the 15th century and is a vibrant amalgamation of tribal and Hindu traditions. It is not about burning effigies but about celebrating nature, spirituality, and the power of the goddess.</p>
                </div>
            </section>
        )
    },
    {
        id: "traditions",
        title: "Unique Rituals",
        icon: Sparkles,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Chariots and Vigil</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                   <p>The festival involves a series of elaborate and fascinating rituals. One of the main attractions is the construction of a massive double-decked chariot (rath), which is pulled by the local people. The festival is a grand spectacle that offers deep insight into the ancient traditions of the Bastar tribes.</p>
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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">A Symbol of Unity</h2>
                <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                    <CardHeader className="p-0 mb-6">
                        <CardTitle className="text-3xl font-bold text-[#E8A33D]">Devotion & Community</CardTitle>
                        <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">SHARED IDENTITY</p>
                    </CardHeader>
                    <CardContent className="p-0 text-[#9AA1C0] text-lg font-medium leading-relaxed">
                        <p>Bastar Dussehra is a powerful symbol of unity, bringing together various tribal communities. The collective participation in the construction of the chariot and the performance of rituals strengthens social bonds and reinforces a shared cultural identity.</p>
                    </CardContent>
                </Card>
            </section>
        )
    }
];

export function BastarDussehraPageContent({ isContent = false }: { isContent?: boolean }) {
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
