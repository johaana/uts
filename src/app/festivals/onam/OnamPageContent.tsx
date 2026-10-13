'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Utensils, Sparkles, MessageSquareQuote, Leaf, CalendarDays } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/product-data";

const recipes = [
    { name: "Avial", link: "/recipes/avial" },
    { name: "Sambar", link: "/recipes/sambar" },
    { name: "Payasam", link: "/recipes/payasam" },
]

const pageSections = [
    { id: "overview", title: "Overview", icon: BookOpen },
    { id: "traditions", title: "Traditions", icon: Sparkles },
    { id: "recipes", title: "The Sadya", icon: Utensils },
    { id: "chants", title: "Chants", icon: MessageSquareQuote },
];

export function OnamPageContent({ isSideNav = false, isContent = false }: { isSideNav?: boolean, isContent?: boolean }) {
    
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
        );
    }

    if (isContent) {
        return (
            <article className="space-y-16 text-left">
                <section id="overview" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-8 text-white">The Return of Mahabali</h2>
                    <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                        <p>Onam is the heartbeat of Kerala, a vibrant harvest festival that transcends religion and caste. It commemorates the annual homecoming of the beloved mythical King Mahabali, whose reign was considered a golden age of equality and prosperity.</p>
                        <p>The celebration unfolds over ten days, beginning on the Atham day, when the first layer of the Pookalam is laid. It is a heartfelt tribute to a king who sacrificed his life for his people, marking a time of feasting, flowers, and community unity.</p>
                    </div>
                </section>
                                     
                <section id="traditions" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-10 text-white">Key Traditions</h2>
                    <div className="grid gap-6">
                        {[
                            { title: "Pookalam", text: "Intricate floral carpets laid at the entrance of homes. Each day, a new layer of fresh flowers is added, increasing in size and complexity as the festival progresses." },
                            { title: "Onasadya", text: "The legendary vegetarian feast served on a banana leaf. It traditionally features over 26 distinct dishes, representing the balance of all flavors." },
                            { title: "Vallam Kali", text: "The spectacular snake boat races held on Kerala's backwaters. Hundreds of rowers paddle in perfect unison to the rhythmic beat of traditional chants." }
                        ].map((item, idx) => (
                            <div key={idx} className="p-8 bg-[#171D3A] rounded-[24px] border border-white/5 group hover:border-[#4FD1C5]/30 transition-all shadow-xl">
                                <h3 className="font-headline text-2xl text-[#4FD1C5] mb-4 font-bold">{item.title}</h3>
                                <p className="text-[#9AA1C0] leading-relaxed font-medium">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="recipes" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-8 text-white">The Sadya Spread</h2>
                    <p className="mb-10 text-[#9AA1C0] text-lg font-medium">Experience the very essence of Kerala's culture on a single banana leaf.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {recipes.map(recipe => (
                           <Link href={recipe.link} key={recipe.name}>
                                <Card className="bg-[#171D3A] border-white/5 overflow-hidden h-full hover:border-[#E8A33D]/40 transition-all hover:-translate-y-1 shadow-lg">
                                    <CardContent className="p-8 flex items-center justify-center min-h-[120px]">
                                        <h3 className="font-headline text-xl font-bold text-center text-white">{recipe.name}</h3>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))}
                    </div>
                </section>
                
                <section id="chants" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-10 text-white text-center">Onappattu</h2>
                    <Card className="bg-white/5 border-white/10 p-10 rounded-[32px]">
                        <CardHeader className="p-0 mb-6">
                            <CardTitle className="text-3xl font-bold text-[#E8A33D]">Maveli Naadu</CardTitle>
                            <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">SONG OF THE GOLDEN AGE</p>
                        </CardHeader>
                        <CardContent className="p-0">
                             <p className="text-xl font-serif italic text-white/90 leading-relaxed">"Maveli naadu vaanidum kaalam, manusharellarum onnupole..."</p>
                            <p className="mt-6 text-[#9AA1C0] text-lg leading-relaxed font-medium">Translates to: "When Maveli ruled the land, all people were equal." This cherished hymn describes the utopian era of King Mahabali's reign.</p>
                        </CardContent>
                    </Card>
                </section>
                
                <section className="not-prose my-16">
                    <h3 className="font-headline text-2xl font-bold mb-10 text-center text-white uppercase tracking-widest">Onam Essentials</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        <ProductCard product={products.yashikaSaree} />
                        <ProductCard product={products.southCottonMundu} />
                        <ProductCard product={products.angroosOnamHamper} />
                    </div>
                </section>
            </article>
        );
    }
    
    return null;
}
