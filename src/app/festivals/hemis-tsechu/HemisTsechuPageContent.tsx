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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">A Vibrant Himalayan Spectacle</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>Hemis Tsechu is a vibrant two-day festival celebrated at the historic Hemis Monastery in Ladakh. This deeply spiritual spectacle commemorates the birth anniversary of Guru Padmasambhava, the revered 8th-century master who spread Tantric Buddhism throughout the Himalayas.</p>
                    <p>During the festival, the entire monastery complex comes alive with the resonant sounds of long horns, cymbals, and drums, providing a rare glimpse into the rich spiritual heritage of Tibetan Buddhism.</p>
                </div>
            </section>
        )
    },
    {
        id: "traditions",
        title: "The Dances",
        icon: Sparkles,
        content: (
            <section className="space-y-12">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Sacred Cham Dances</h2>
                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium">
                   <p>The highlight of the festival is the 'Chams', a series of sacred masked dances performed by monks. These are deep meditative practices that dramatize the triumph of good over evil. The lamas don elaborate brocade costumes and intricately painted masks, creating an otherworldly atmosphere.</p>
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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Wisdom and Compassion</h2>
                <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                    <CardHeader className="p-0 mb-6">
                        <CardTitle className="text-3xl font-bold text-[#E8A33D]">Spiritual Merit</CardTitle>
                        <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">BUDDHIST PHILOSOPHY</p>
                    </CardHeader>
                    <CardContent className="p-0 text-[#9AA1C0] text-lg font-medium leading-relaxed">
                        <p>The core theme of Hemis is the victory of wisdom over ignorance. It is believed that witnessing these sacred dances bestows spiritual merit and wards off misfortune, reinforcing the principle that compassion can overcome suffering.</p>
                    </CardContent>
                </Card>
            </section>
        )
    }
];

export function HemisTsechuPageContent({ isContent = false }: { isContent?: boolean }) {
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
