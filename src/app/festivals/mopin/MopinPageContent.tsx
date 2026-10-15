'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Sparkles, Utensils } from "lucide-react";

const pageContent = [
    {
        id: "overview",
        title: "Overview",
        icon: BookOpen,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Galo Tribe's Harvest</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>The Mopin festival is a vibrant agricultural event celebrated by the Galo community of Arunachal Pradesh. Dedicated to the goddess Mopin Ane, it marks the beginning of the new agrarian season.</p>
                    <p>It is a joyous celebration of fertility and prosperity, where the community offers prayers to drive away evil spirits and seek blessings for a bountiful harvest and shared well-being.</p>
                </div>
            </section>
        )
    },
    {
        id: "traditions",
        title: "Traditions",
        icon: Sparkles,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Cultural Highlights</h2>
                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium">
                   <p>A key ritual involves smearing rice powder ('eti') on each other's faces as a gesture of harmony. The 'Popir' dance, performed by women in traditional white attire, is the pulsating rhythmic heart of the festival.</p>
                   <p>The celebration also involves the sacred sacrifice of a mithun, whose blood is distributed as a communal blessing, reinforcing the living link to ancient animist traditions.</p>
                </div>
            </section>
        )
    },
    {
        id: "foods",
        title: "Feasts",
        icon: Utensils,
        content: (
            <section className="space-y-12">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Festive Offering</h2>
                <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                    <CardHeader className="p-0 mb-6">
                        <CardTitle className="text-3xl font-bold text-[#4FD1C5]">Apung and Aamin</CardTitle>
                        <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">SACRED FLAVORS</p>
                    </CardHeader>
                    <CardContent className="p-0 text-[#9AA1C0] text-lg font-medium leading-relaxed">
                        <p>No celebration is complete without 'Apung' (rice beer) and 'Aamin', a traditional dish made of rice and meat. These flavors represent the community's bond with the land and the fruits of their collective labor.</p>
                    </CardContent>
                </Card>
            </section>
        )
    }
];

export function MopinPageContent({ isContent = false }: { isContent?: boolean }) {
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
