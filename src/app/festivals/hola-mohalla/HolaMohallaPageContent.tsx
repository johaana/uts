'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Sparkles, MessageSquareQuote, ShieldCheck } from "lucide-react";

const pageContent = [
    {
        id: "overview",
        title: "Overview",
        icon: BookOpen,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Birth of Hola Mohalla</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>Hola Mohalla is a significant Sikh festival established in 1701 by the tenth Sikh Guru, Guru Gobind Singh. It was created as an occasion for Sikhs to showcase their martial skills and military preparedness.</p>
                    <p>The name signifies this warrior spirit: 'Hola' is a masculine form of Holi, and 'Mohalla' refers to a military parade. It remains a day for demonstrating courage, discipline, and communal unity.</p>
                </div>
            </section>
        )
    },
    {
        id: "traditions",
        title: "Celebrations",
        icon: Sparkles,
        content: (
            <section className="space-y-12">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">A Spectacle of Valor</h2>
                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium">
                   <p>The festival features grand processions led by the Nihang Singhs, the ancient order of Sikh warriors. They perform thrilling displays of Gatka (martial arts), swordsmanship, and horse-riding stunts.</p>
                   <p>The air is filled with religious hymns, poetry, and the spirit of 'seva' (selfless service), with massive community kitchens (langars) serving all visitors regardless of background.</p>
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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Eternal Optimism</h2>
                <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                    <CardHeader className="p-0 mb-6">
                        <CardTitle className="text-3xl font-bold text-[#E8A33D]">Chardi Kala</CardTitle>
                        <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">UNWAVERING SPIRIT</p>
                    </CardHeader>
                    <CardContent className="p-0 text-[#9AA1C0] text-lg font-medium leading-relaxed">
                        <p>Hola Mohalla reinforces the Sikh ideal of 'Chardi Kala'—maintaining eternal optimism even in the face of adversity. It is a powerful reminder of a history of courage and a commitment to protecting the innocent.</p>
                    </CardContent>
                </Card>
            </section>
        )
    }
];

export function HolaMohallaPageContent({ isContent = false }: { isContent?: boolean }) {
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
