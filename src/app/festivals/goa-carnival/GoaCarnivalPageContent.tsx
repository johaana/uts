'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Sparkles, Music } from "lucide-react";

const pageContent = [
    {
        id: "overview",
        title: "Overview",
        icon: BookOpen,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">A Portuguese Legacy</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>The Goa Carnival is a vibrant, four-day festival of pure revelry held in Goa just before the start of Lent. It is a spectacular legacy of the state's Portuguese colonial rule and remains a unique celebration in Asia.</p>
                    <p>Presided over by the mythical King Momo, who declares a decree of "Kha, Piye, Aani Majja Kar" (Eat, Drink, and Make Merry), the carnival turns the streets of Goa into a riot of color and music.</p>
                </div>
            </section>
        )
    },
    {
        id: "traditions",
        title: "Highlights",
        icon: Sparkles,
        content: (
            <section className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Floats and Parades</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                   <p>The highlight is the grand parade featuring elaborate floats, masked dancers, and electrifying live music. It conclude with the 'Red and Black' dance, where participants dress in the namesake colors for a final night of celebration.</p>
                </div>
            </section>
        )
    },
    {
        id: "music",
        title: "Music & Dance",
        icon: Music,
        content: (
            <section className="space-y-12">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Sound of Joy</h2>
                <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                    <CardHeader className="p-0 mb-6">
                        <CardTitle className="text-3xl font-bold text-[#E8A33D]">Street Beats</CardTitle>
                        <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">SYNCRETIC CULTURE</p>
                    </CardHeader>
                    <CardContent className="p-0 text-[#9AA1C0] text-lg font-medium leading-relaxed">
                        <p>Music is the heartbeat of the carnival. From traditional Goan folk to modern pop, live bands perform throughout the state, fostering an atmosphere where social boundaries dissolve in collective joy.</p>
                    </CardContent>
                </Card>
            </section>
        )
    }
];

export function GoaCarnivalPageContent({ isContent = false }: { isContent?: boolean }) {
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
