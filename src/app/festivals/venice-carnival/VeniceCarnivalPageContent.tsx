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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-[#17151A]">A Farewell to Indulgence</h2>
                <div className="space-y-6 text-[#6D6870] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>The Carnival of Venice is an ancient and enchanting festival that marks the "farewell to meat" before the 40 days of Lent. It is world-famous for its elaborate masks, which allowed Venetians to temporarily abandon their social class and identity.</p>
                </div>
            </section>
        )
    },
    {
        id: "traditions",
        title: "Masks & Balls",
        icon: Sparkles,
        content: (
            <section className="space-y-12">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-[#17151A]">An Elegant Spectacle</h2>
                <Card className="bg-[#F7F4EE] border-[#DED9D0] p-10 rounded-[32px] border-none shadow-none">
                    <CardHeader className="p-0 mb-6 text-left">
                        <CardTitle className="text-3xl font-bold text-[#E94368]">The art of anonymity</CardTitle>
                        <p className="text-[10px] text-[#6D6870] uppercase tracking-widest font-bold">HISTORIC RITUALS</p>
                    </CardHeader>
                    <CardContent className="p-0 text-[#17151A] text-lg font-medium leading-relaxed text-left">
                        <p>The carnival is famous for its grand masquerade balls, where participants don elaborate period costumes. Key events include the 'Volo dell'Angelo' (Flight of the Angel) in St. Mark's Square and the 'Festa delle Marie', a parade that recalls historical tributes.</p>
                    </CardContent>
                </Card>
            </section>
        )
    }
];

export function VeniceCarnivalPageContent() {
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
