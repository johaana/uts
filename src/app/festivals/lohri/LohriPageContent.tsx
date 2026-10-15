'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Utensils, Sparkles, MessageSquareQuote, Flame } from "lucide-react";
import Link from "next/link";

const recipes = [
    { name: "Pinni", link: "/recipes/pinni" },
    { name: "Gajar Ka Halwa", link: "/recipes/gajar-ka-halwa" },
]

const pageSections = [
    { id: "overview", title: "Overview", icon: BookOpen },
    { id: "rituals", title: "The Bonfire", icon: Flame },
    { id: "recipes", title: "Winter Treats", icon: Utensils },
    { id: "songs", title: "Folk Lore", icon: MessageSquareQuote },
];

export function LohriPageContent({ isSideNav = false, isContent = false }: { isSideNav?: boolean, isContent?: boolean }) {
    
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
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-8 text-white">A Harvest of Warmth</h2>
                    <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                        <p>Lohri is a vibrant harvest festival celebrated in the Punjab region, marking the passing of the winter solstice. It is a time for farmers to celebrate the ripening of winter crops, especially sugarcane.</p>
                        <p>The festival is a celebration of fire and sun, expressing gratitude for the life-giving energy that sustains agriculture and community. It is also a day to honor the legendary Dulla Bhatti, the 'Robin Hood of Punjab'.</p>
                    </div>
                </section>
                
                <section id="rituals" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-10 text-white">The Sacred Fire</h2>
                    <div className="grid gap-6">
                        {[
                            { title: "The Bonfire", text: "As the sun sets, families gather around a crackling fire to offer sesame seeds, jaggery, and popcorn into the flames as a gesture of thanks." },
                            { title: "Folk Dances", text: "The air resonates with the beats of the dhol, as communities perform the energetic Bhangra and Gidda dances." },
                            { title: "Dulla Bhatti", text: "Children go door-to-door singing songs in praise of the hero Dulla Bhatti, who rescued girls from slavery." }
                        ].map((item, idx) => (
                            <div key={idx} className="p-8 bg-[#171D3A] rounded-[24px] border border-white/5 group hover:border-[#4FD1C5]/30 transition-all">
                                <h3 className="font-headline text-2xl text-[#4FD1C5] mb-4 font-bold">{item.title}</h3>
                                <p className="text-[#9AA1C0] leading-relaxed font-medium">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="recipes" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-8 text-white">Winter Delicacies</h2>
                    <p className="mb-10 text-[#9AA1C0] text-lg font-medium">Warm, nutrient-dense sweets define the flavors of a Punjabi winter.</p>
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

                 <section id="songs" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-10 text-white">Folk Lore</h2>
                    <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                        <CardHeader className="p-0 mb-6">
                            <CardTitle className="text-3xl font-bold text-[#E8A33D]">Sunder Mundariye Ho!</CardTitle>
                            <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">SONG OF THE HERO</p>
                        </CardHeader>
                        <CardContent className="p-0">
                             <p className="text-xl font-serif italic text-white/90 leading-relaxed">"Sunder mundariye ho! Tera kaun vichara ho! Dulla Bhatti walla ho!..."</p>
                            <p className="mt-6 text-[#9AA1C0] text-lg leading-relaxed font-medium">The most famous Lohri song, recounting the story of Dulla Bhatti and his heroic deeds.</p>
                        </CardContent>
                    </Card>
                </section>
            </article>
        );
    }
    
    return null;
}
