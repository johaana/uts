'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Utensils, Sparkles, MessageSquareQuote, Moon } from "lucide-react";
import Link from "next/link";

const recipes = [
    { name: "Sheer Khurma", link: "/recipes/sheer-khurma" },
    { name: "Biryani", link: "/recipes/biryani" },
    { name: "Haleem", link: "/recipes/haleem" },
]

const pageSections = [
    { id: "overview", title: "Overview", icon: BookOpen },
    { id: "traditions", title: "Traditions", icon: Sparkles },
    { id: "recipes", title: "Sacred Offerings", icon: Utensils },
];

export function EidAlFitrPageContent({ isSideNav = false, isContent = false }: { isSideNav?: boolean, isContent?: boolean }) {
    
    if (isSideNav) {
        return (
            <div className="p-8 border-l-4 border-[#E8A33D] bg-[#E8A33D]/5 rounded-r-[32px] text-left">
                <h2 className="font-headline text-2xl font-bold mb-8 text-white">In This Article</h2>
                <ul className="space-y-6">
                    {pageSections.map(section => (
                        <li key={section.id}>
                            <a href={`#${section.id}`} className="flex items-center gap-3 text-[#9AA1C0] hover:text-white transition-colors group">
                                <section.icon className="w-5 h-5 text-[#E8A33D] group-hover:scale-110 transition-transform" />
                                <span className="font-bold uppercase tracking-widest text-[10px]">{section.title}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    if (isContent) {
        return (
            <article className="space-y-16 text-left">
                <section id="overview" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-8 text-white">The Spirit of Gratitude</h2>
                    <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                        <p>Eid al-Fitr, often called the "Festival of Breaking the Fast," marks the conclusion of Ramadan, the Islamic holy month of fasting. It is a day of profound gratitude, where Muslims express thanks to Allah for the strength and endurance granted during the month-long fast.</p>
                        <p>The spirit of the day is one of pure joy, heartfelt forgiveness, and immense charity. It is a time when the boundaries of social status dissolve as the community gathers for the special Eid prayers, followed by feasting and visiting loved ones.</p>
                    </div>
                </section>
                
                <section id="traditions" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-10 text-white">Universal Rituals</h2>
                    <div className="grid gap-6">
                        {[
                            { title: "Zakat al-Fitr", text: "A charitable donation given to the poor before the Eid prayers, ensuring that everyone in the community can partake in the joy of the festival." },
                            { title: "Eid Salat", text: "Special congregational prayers held in mosques or large open grounds, where the community unites in a singular act of devotion." },
                            { title: "Eidi", text: "The beloved tradition where elders present children and younger family members with money or gifts as a token of love and blessing." }
                        ].map((item, idx) => (
                            <div key={idx} className="p-8 bg-[#171D3A] rounded-[24px] border border-white/5 group hover:border-[#4FD1C5]/30 transition-all">
                                <h3 className="font-headline text-2xl text-[#4FD1C5] mb-4 font-bold">{item.title}</h3>
                                <p className="text-[#9AA1C0] leading-relaxed font-medium">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="recipes" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-8 text-white">Sacred Flavors</h2>
                    <p className="mb-10 text-[#9AA1C0] text-lg font-medium">Eid is synonymous with feasting, where families share elaborate meals after a month of spiritual focus.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {recipes.map(recipe => (
                           <Link href={recipe.link} key={recipe.name}>
                                <Card className="bg-[#171D3A] border-white/5 overflow-hidden h-full hover:border-[#E8A33D]/40 transition-all hover:-translate-y-1 shadow-lg">
                                    <CardContent className="p-10 flex items-center justify-center min-h-[120px]">
                                        <h3 className="font-headline text-xl font-bold text-center text-white">{recipe.name}</h3>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))}
                    </div>
                </section>
            </article>
        );
    }
    
    return null;
}
