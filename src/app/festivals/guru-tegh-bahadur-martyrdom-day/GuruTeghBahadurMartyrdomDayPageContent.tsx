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
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Shield of India</h2>
                <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                    <p>Guru Tegh Bahadur's Martyrdom Day, or Shaheedi Diwas, commemorates the sacrifice of the ninth Sikh Guru. He is revered as 'Hind di Chadar' for his stand against religious persecution.</p>
                    <p>His sacrifice in 1675 remains a powerful symbol of the right of every individual to practice their faith freely and without fear.</p>
                </div>
            </section>
        )
    },
    {
        id: "legacy",
        title: "Legacy",
        icon: Sparkles,
        content: (
            <section className="space-y-12">
                <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Upholding Rights</h2>
                <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                    <CardHeader className="p-0 mb-6">
                        <CardTitle className="text-3xl font-bold text-[#E8A33D]">A Principled Stand</CardTitle>
                        <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">HUMAN DIGNITY</p>
                    </CardHeader>
                    <CardContent className="p-0 text-[#9AA1C0] text-lg font-medium leading-relaxed">
                        <p>Special prayer meetings and processions are held to remember his life. His sacrifice is a testament to the core Sikh principles of righteousness and the defense of human rights for all of humanity.</p>
                    </CardContent>
                </Card>
            </section>
        )
    }
];

export function GuruTeghBahadurMartyrdomDayPageContent({ isContent = false }: { isContent?: boolean }) {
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

const pageSections = [
    { id: "overview", title: "Overview", icon: BookOpen },
    { id: "legacy", title: "Legacy", icon: Sparkles },
];
