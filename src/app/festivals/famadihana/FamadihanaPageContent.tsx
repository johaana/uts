'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Sparkles, MessageSquareQuote } from "lucide-react";

const pageContent = [
    {
        id: "story",
        title: "The Story",
        icon: BookOpen,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">A Celebration of Kinship</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>Famadihana, or 'the turning of the bones', is a unique and deeply intimate funerary tradition of the Malagasy people. Unlike the somber mood of Western funerals, it is a joyous celebration and a grand reunion that honors the ancestors.</p>
                    <p>The practice is rooted in the belief that spirits do not join the world of ancestors until their bodies have completely decomposed. It is a time to show the deceased that they are not forgotten and to update them on family news.</p>
                </div>
            </section>
        )
    },
    {
        id: "ritual",
        title: "The Ritual",
        icon: Sparkles,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Dancing with Ancestors</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                   <p>The remains of ancestors are carefully exhumed and lovingly wrapped in new, fine silk shrouds. This is followed by a joyous celebration where family members dance with the bodies to live music, creating a surreal and powerful sight of communion between the living and the dead.</p>
                </div>
            </section>
        )
    },
    {
        id: "meaning",
        title: "The Meaning",
        icon: MessageSquareQuote,
        content: (
            <section className="space-y-12">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">A Bridge Between Worlds</h2>
                <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                    <CardHeader className="p-0 mb-6">
                        <CardTitle className="text-3xl font-bold text-[#E8A33D]">Eternal Love</CardTitle>
                        <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">BEYOND DEATH</p>
                    </CardHeader>
                    <CardContent className="p-0 text-[#9AA1C0] text-lg font-medium leading-relaxed">
                        <p>Famadihana is a powerful affirmation that love and memory can bridge the gap between the world of the living and the world of the ancestors. It remains an essential and beautiful act of honoring lineage.</p>
                    </CardContent>
                </Card>
            </section>
        )
    }
];

export function FamadihanaPageContent() {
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
