'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Music, Sparkles, ShieldCheck } from "lucide-react";

const pageContent = [
    {
        id: "overview",
        title: "Overview",
        icon: BookOpen,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Traveling Festival</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>The Madai Festival is a prominent and vibrant celebration of the Gond tribe in Chhattisgarh. Its unique 'traveling' nature defines it: starting in Bastar, it moves from village to village over several months.</p>
                    <p>It is a time of intense religious fervor and grand cultural exchange, reaffirming community bonds as tribal chiefs and devotees congregate to seek blessings for a prosperous year.</p>
                </div>
            </section>
        )
    },
    {
        id: "culture",
        title: "Highlights",
        icon: Sparkles,
        content: (
            <section className="space-y-12">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Tribal Rhythms</h2>
                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium prose max-w-none">
                   <p>The festival serves as a massive cultural fair. It is inaugurated with a deity's palanquin procession and features high-energy folk dances like the Saila, Karma, and Panthi. These performances are vital vessels of Gond oral history and identity.</p>
                </div>
            </section>
        )
    }
];

export function MadaiFestivalPageContent({ isContent = false }: { isContent?: boolean }) {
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
        <div className="p-8 border-l-4 border-[#4FD1C5] bg-[#4FD1C5]/5 rounded-r-[32px] text-left">
            <h2 className="font-headline text-2xl font-bold mb-8 text-white">In This Article</h2>
            <ul className="space-y-6">
                {pageContent.map(section => (
                    <li key={section.id}>
                        <a href={`#${section.id}`} className="flex items-center gap-3 text-[#9AA1C0] hover:text-white transition-colors group">
                            <section.icon className="w-5 h-5 text-[#4FD1C5] group-hover:scale-110 transition-transform" />
                            <span className="font-bold uppercase tracking-widest text-[10px]">{section.title}</span>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}
