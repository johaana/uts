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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">A Luminous Tradition</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>Karthigai Deepam is an ancient festival of lights celebrated by Tamil Hindus. It occurs when the moon is in conjunction with the Karthigai star, transforming towns and homes into a divine glowing landscape.</p>
                    <p>The festival is most iconic in Tiruvannamalai, where a massive Mahadeepam fire is lit atop the Annamalai hill, symbolizing the cosmic light of Lord Shiva that dispels all ignorance.</p>
                </div>
            </section>
        )
    },
    {
        id: "traditions",
        title: "Celebrations",
        icon: Sparkles,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Lighting the Path</h2>
                <div className="space-y-6 text-[#9AA1C0] text-lg leading-relaxed font-medium">
                   <p>The core tradition involves lighting countless earthen oil lamps (agal vilakkus). Homes are deep-cleaned and adorned with beautiful Kolams, inviting prosperity and blessings into the household.</p>
                   <p>Special offerings like Pori Urundai (puffed rice balls) and sweet pancakes are shared among families, marking a time of warmth and community bonding.</p>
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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Victory of Light</h2>
                <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                    <CardHeader className="p-0 mb-6">
                        <CardTitle className="text-3xl font-bold text-[#E8A33D]">Spiritual Renewal</CardTitle>
                        <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">INNER RADIANCE</p>
                    </CardHeader>
                    <CardContent className="p-0 text-[#9AA1C0] text-lg font-medium leading-relaxed">
                        <p>The lit lamp is a powerful symbol of knowledge overcoming ignorance. It represents the inner light that every individual must kindle to receive divine blessings and achieve spiritual clarity.</p>
                    </CardContent>
                </Card>
            </section>
        )
    }
];

export function KarthigaiDeepamPageContent({ isContent = false }: { isContent?: boolean }) {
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
