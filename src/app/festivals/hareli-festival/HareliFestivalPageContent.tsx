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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Celebrating the Monsoon Greenery</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>Hareli, literally 'greenery', is a significant harvest festival celebrated by the farming communities of Chhattisgarh. Observed during the peak of the monsoon, it marks the time when fields are lush and nature is most bountiful.</p>
                    <p>It is a day of immense gratitude to the earth and a collective prayer for a bountiful harvest, representing a joyous respite for farmers before the hard work of paddy transplantation begins.</p>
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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Worship of Farm Tools</h2>
                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium">
                   <p>A central aspect of Hareli is the worship of agricultural implements and cattle. Farmers clean their tools and offer prayers in a special puja, symbolizing deep respect for the instruments of their livelihood.</p>
                   <div className="p-8 bg-white/5 border border-white/10 rounded-[32px]">
                      <h4 className="font-headline text-2xl font-bold text-[#E8A33D] mb-4">The Gedi Tradition</h4>
                      <p>An iconic tradition is the 'Gedi', where people enjoy walking on bamboo stilts. This playful game traditionally helped villagers navigate muddy paths during the monsoon season.</p>
                   </div>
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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Harmony with Nature</h2>
                <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                    <CardHeader className="p-0 mb-6">
                        <CardTitle className="text-3xl font-bold text-[#4FD1C5]">Ecological Balance</CardTitle>
                        <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">Symbiotic Connection</p>
                    </CardHeader>
                    <CardContent className="p-0 text-[#9AA1C0] text-lg font-medium leading-relaxed">
                        <p>Hareli reflects the deep-rooted connection between tribal communities and the natural world. It underscores the importance of sustainable agriculture and the philosophy of living in harmony with the environment.</p>
                    </CardContent>
                </Card>
            </section>
        )
    }
];

export function HareliFestivalPageContent({ isContent = false }: { isContent?: boolean }) {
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
