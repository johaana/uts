'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Info, ShieldCheck, ArrowRight, MessageSquareQuote } from "lucide-react";

const pageContent = [
    {
        id: "story",
        title: "The Story",
        icon: BookOpen,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">An Accidental Tradition</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>La Tomatina is the world's most famous food fight, an annual event that transforms the quiet streets of Buñol, Spain, into a sea of red. Its origins are remarkably unscripted, dating back to a 1945 street brawl where local youths began pelting each other with vegetable-stall tomatoes.</p>
                    <p>Despite early bans, the tradition persisted through pure communal joy, eventually becoming a globally recognized festival that attracts participants from every corner of the world.</p>
                </div>
            </section>
        )
    },
    {
        id: "rules",
        title: "The Rules",
        icon: Info,
        content: (
            <section className="space-y-12">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">One Hour of Mayhem</h2>
                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium prose max-w-none">
                   <p>The fight lasts for exactly one hour. Trucks dump over 120 metric tons of over-ripe tomatoes into the town square, and for 60 minutes, social order is joyfully suspended. To ensure safety, participants must squash tomatoes before throwing them and are prohibited from bringing any other objects into the square.</p>
                   <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                      <MessageSquareQuote className="w-8 h-8 text-[#E8A33D] mb-4" />
                      <p className="text-xl font-serif italic text-white/90">"A sea of red pulp, washing away inhibitions and leaving only the memory of chaotic joy."</p>
                   </Card>
                </div>
            </section>
        )
    }
];

export function LaTomatinaPageContent({ isContent = false }: { isContent?: boolean }) {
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
