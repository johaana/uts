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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">An Accidental Tradition</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>Some festivals are born from ancient myths, others from sacred traditions. The Boryeong Mud Festival, however, has a much more modern and commercial origin story. In the mid-1990s, a cosmetics company sought to promote its new line of beauty products using the mineral-rich mud from the Boryeong mud flats.</p>
                    <p>What started as a marketing campaign morphed into one of South Korea's biggest international festivals. Millions of visitors now come every July to Daecheon Beach, not just for the supposed health benefits, but for the sheer, unadulterated fun of getting messy. It's a celebration that proves that sometimes, the best traditions are the ones we create ourselves.</p>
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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Mud, Music, and Mayhem</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                   <p>The festival is a giant, muddy playground. The main attractions include massive mud pools, mud slides, a 'mud prison', and mud skiing competitions. The atmosphere is electric, with live music, concerts, and a vibrant beach party vibe. Participants can also indulge in mud massages and other beauty treatments. The event culminates in a spectacular closing ceremony with a grand fireworks display over the beach.</p>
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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Pure Joy</h2>
                <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                    <CardHeader className="p-0 mb-6">
                        <CardTitle className="text-3xl font-bold text-[#E8A33D]">Inhibition and Connection</CardTitle>
                        <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">MODERN REVELRY</p>
                    </CardHeader>
                    <CardContent className="p-0 text-[#9AA1C0] text-lg font-medium leading-relaxed">
                        <p>Unlike festivals steeped in deep religious significance, Boryeong is a celebration of pure, uninhibited fun. It's an opportunity for people to let go of their inhibitions, get messy, and connect with others in a playful environment. It is a modern festival success story of art, tourism, and community.</p>
                    </CardContent>
                </Card>
            </section>
        )
    }
];

export function BoryeongMudFestivalPageContent({ isContent = false }: { isContent?: boolean }) {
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
