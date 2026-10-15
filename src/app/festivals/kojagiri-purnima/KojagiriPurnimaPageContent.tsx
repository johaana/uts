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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Night of the Awakened</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>Kojagiri Purnima, or Sharad Purnima, is a serene harvest festival marking the official end of the monsoon. Dedicated to Goddess Lakshmi, the name 'Kojagiri' refers to the Sanskrit phrase "Who is awake?".</p>
                    <p>It is believed that on this luminous night, the Goddess roams the earth, bestowing her blessings of prosperity upon those who remain vigilant and engaged in worship under the brilliance of the full moon.</p>
                </div>
            </section>
        )
    },
    {
        id: "traditions",
        title: "Rituals",
        icon: Sparkles,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Masala Milk and Moonlight</h2>
                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium">
                   <p>A cherished tradition is the preparation of 'masala doodh'—rich milk infused with saffron and nuts, left in the open moonlight. This practice is rooted in the belief that the milk absorbs the moon's healing 'Amrit' or divine nectar.</p>
                   <p>Families gather on terraces for a nocturnal vigil (jagarana), playing games and singing hymns until the moon-charged milk is shared as a blessed offering after midnight.</p>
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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Healing and Abundance</h2>
                <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                    <CardHeader className="p-0 mb-6">
                        <CardTitle className="text-3xl font-bold text-[#4FD1C5]">Lunar Vitality</CardTitle>
                        <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">REJUVENATION</p>
                    </CardHeader>
                    <CardContent className="p-0 text-[#9AA1C0] text-lg font-medium leading-relaxed">
                        <p>The moon on this night is believed to be closest to the earth, its rays imbued with curative properties. By staying awake, devotees seek both spiritual and physical rejuvenation, aligning their lives with the auspicious light of the autumn moon.</p>
                    </CardContent>
                </Card>
            </section>
        )
    }
];

export function KojagiriPurnimaPageContent({ isContent = false }: { isContent?: boolean }) {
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
