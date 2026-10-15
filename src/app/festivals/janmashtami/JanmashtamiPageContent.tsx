'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Sparkles, MessageSquareQuote, CheckCircle, ShieldCheck } from "lucide-react";
import Image from "next/image";

const pageContent = [
    {
        id: "overview",
        title: "Overview",
        icon: BookOpen,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Divine Advent</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>Janmashtami, or Krishna Janmashtami, is a vibrant celebration of the birth of Lord Krishna, the eighth avatar of Lord Vishnu. Revered as a mischievous child, a divine lover, and the compassionate guide of the Bhagavad Gita, Krishna is a central figure in Hindu tradition.</p>
                    <p>The festival marks the victory of hope over tyranny, commemorating Krishna's miraculous birth in a prison cell to save the world from the demon king Kansa.</p>
                </div>
            </section>
        )
    },
    {
        id: "traditions",
        title: "Rituals",
        icon: Sparkles,
        content: (
            <section className="space-y-12">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">How to Celebrate</h2>
                <div className="space-y-8">
                    <div className="flex items-start gap-4">
                        <CheckCircle className="w-6 h-6 text-[#E8A33D] shrink-0" />
                        <div className="space-y-2">
                           <h4 className="text-xl font-bold text-white">Fasting and Puja</h4>
                           <p className="text-[#9AA1C0] leading-relaxed">Devotees observe a day-long fast, broken only at midnight, the traditional hour of Krishna's birth. Temples are adorned, and idols are placed in cradles.</p>
                        </div>
                    </div>
                    <Card className="overflow-hidden bg-[#1E2650] border-white/5">
                        <div className="flex flex-col md:flex-row">
                            <div className="md:w-1/2 p-8 space-y-4">
                                <h3 className="text-2xl font-bold text-white font-headline">Dahi Handi</h3>
                                <p className="text-sm text-[#9AA1C0] leading-relaxed">In Maharashtra, the boisterous 'Dahi Handi' tradition reenacts Krishna's playful love for butter. Teams form massive human pyramids to break earthen pots hung high in urban centers.</p>
                            </div>
                            <div className="md:w-1/2 relative h-48 md:h-auto">
                                <Image src="https://i.postimg.cc/T3ccXCRv/dahi-handi.jpg" alt="Dahi Handi" fill className="object-cover" data-ai-hint="dahi handi" />
                            </div>
                        </div>
                    </Card>
                </div>
            </section>
        )
    },
    {
        id: "chants",
        title: "Chants",
        icon: MessageSquareQuote,
        content: (
            <section className="space-y-12">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Great Chant</h2>
                <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                    <CardHeader className="p-0 mb-6">
                        <CardTitle className="text-3xl font-bold text-[#E8A33D]">Hare Krishna Mahamantra</CardTitle>
                        <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">SACRED DELIVERANCE</p>
                    </CardHeader>
                    <CardContent className="p-0 text-[#9AA1C0] text-lg font-medium leading-relaxed">
                        <p className="text-xl font-serif italic text-white/90">"Hare Krishna, Hare Krishna, Krishna Krishna, Hare Hare, Hare Rama, Hare Rama, Rama Rama, Hare Hare"</p>
                        <p className="mt-6">This sixteen-word mantra is believed to purify the consciousness and foster a deep spiritual connection.</p>
                    </CardContent>
                </Card>
            </section>
        )
    }
];

export function JanmashtamiPageContent({ isContent = false }: { isContent?: boolean }) {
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
