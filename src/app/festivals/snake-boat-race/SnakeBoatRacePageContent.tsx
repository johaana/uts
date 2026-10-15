'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Sparkles, MessageSquareQuote, Trophy } from "lucide-react";

const pageContent = [
    {
        id: "overview",
        title: "Overview",
        icon: BookOpen,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Unity and Power</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>Vallam Kali is an electrifying spectacle of speed and rhythm on Kerala's backwaters. Originating as war canoes for feudal kings, these massive 'Chundan Vallams' (snake boats) are now symbols of sport and village pride.</p>
                    <p>Each boat, stretching over 100 feet, is crewed by more than 100 rowers who paddle in perfect unison to the beat of traditional drums and melodic chants.</p>
                </div>
            </section>
        )
    },
    {
        id: "races",
        title: "The Races",
        icon: Trophy,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Legendary Battels</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                   <p>The Nehru Trophy Boat Race in Alappuzha is the most prestigious, often called the 'Olympics of Snake Boat Races'. Other major events include the ritualistic Aranmula Vallamkali and the ancient Champakulam Moolam race.</p>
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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Brotherhood</h2>
                <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                    <CardHeader className="p-0 mb-6">
                        <CardTitle className="text-3xl font-bold text-[#E8A33D]">Unity in Rhythm</CardTitle>
                        <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">CULTURAL IDENTITY</p>
                    </CardHeader>
                    <CardContent className="p-0 text-[#9AA1C0] text-lg font-medium leading-relaxed">
                        <p>Beyond the competition, the race represents an incredible sense of brotherhood and discipline. The synchronized rowing and collective will to win make it a profound expression of Kerala's enduring connection to its waterways.</p>
                    </CardContent>
                </Card>
            </section>
        )
    }
];

export function SnakeBoatRacePageContent({ isContent = false }: { isContent?: boolean }) {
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
        );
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
