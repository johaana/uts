'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Sparkles, MessageSquareQuote } from "lucide-react";

const pageContent = [
    {
        id: "overview",
        title: "Overview",
        icon: BookOpen,
        content: (
            <section className="space-y-8 text-left">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-[#17151A]">A Celebration of New Beginnings</h2>
                <div className="space-y-6 text-[#6D6870] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>Chinese New Year, also known as the Spring Festival, is the most important festival in China and for Chinese communities worldwide. It is a time for families to reunite, to honor deities and ancestors, and to welcome a new year with hopes for prosperity.</p>
                    <p>The festival is steeped in legends, most famously that of the mythical beast Nian, which would come to prey on villagers at the start of each new year. The discovery that Nian was afraid of the color red and loud noises led to the vibrant traditions we see today.</p>
                </div>
            </section>
        )
    },
    {
        id: "traditions",
        title: "Traditions",
        icon: Sparkles,
        content: (
            <section className="space-y-8 text-left">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-[#17151A]">Reunions and Red Envelopes</h2>
                <div className="grid gap-6">
                    {[
                        { title: "Reunion Dinner", text: "A grand feast on New Year's Eve, where family members travel across great distances to be together." },
                        { title: "Hongbao", text: "The tradition of giving money in red envelopes as a sign of good wishes and prosperity for the younger generation." },
                        { title: "The Lantern Festival", text: "Marking the end of the 15-day celebration with glowing lanterns and sweet glutinous rice balls." }
                    ].map((item, idx) => (
                        <div key={idx} className="p-8 bg-white border border-[#DED9D0] rounded-[24px]">
                            <h3 className="font-headline text-2xl text-[#E94368] mb-4 font-bold">{item.title}</h3>
                            <p className="text-[#6D6870] leading-relaxed font-medium">{item.text}</p>
                        </div>
                    ))}
                </div>
            </section>
        )
    },
    {
        id: "significance",
        title: "Significance",
        icon: MessageSquareQuote,
        content: (
            <section className="space-y-12 text-left">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-[#17151A]">Family & Renewal</h2>
                <Card className="bg-[#F7F4EE] border-[#DED9D0] p-10 rounded-[32px] border-none shadow-none">
                    <CardHeader className="p-0 mb-6 text-left">
                        <CardTitle className="text-3xl font-bold text-[#E94368]">filial piety</CardTitle>
                        <p className="text-[10px] text-[#6D6870] uppercase tracking-widest font-bold">CORE CULTURAL VALUES</p>
                    </CardHeader>
                    <CardContent className="p-0 text-[#17151A] text-lg font-medium leading-relaxed text-left">
                        <p>At its heart, Chinese New Year is a celebration of family. The festival reinforces the values of filial piety, respect for elders, and the importance of community. It is a time to let go of past year's troubles and welcome a fresh start.</p>
                    </CardContent>
                </Card>
            </section>
        )
    }
];

export function ChineseNewYearPageContent() {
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
