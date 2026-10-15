'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Sparkles, MessageSquareQuote, Drama } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/product-data";

const pageSections = [
    { id: "overview", title: "Overview", icon: BookOpen },
    { id: "traditions", title: "Celebrations", icon: Drama },
    { id: "significance", title: "Significance", icon: MessageSquareQuote },
];

export function DussehraPageContent({ isSideNav = false, isContent = false }: { isSideNav?: boolean, isContent?: boolean }) {
    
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
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-8 text-white">The Triumph of Dharma</h2>
                    <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                        <p>Dussehra, also known as Vijayadashami, marks the culmination of the nine nights of Navratri. It is a day that celebrates the victory of Lord Rama over the ten-headed demon king, Ravana, a narrative that stands as the cornerstone of the epic Ramayana.</p>
                        <p>Across India, this day is celebrated with diverse regional flavors—from the grand elephant processions of Mysore to the vibrant Ramlila plays of the North. It is a universal reminder that no matter how formidable the darkness, the light of truth and righteousness eventually prevails.</p>
                    </div>
                </section>
                
                <section id="traditions" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-10 text-white">The Fiery Spectacle</h2>
                    <div className="grid gap-6">
                        {[
                            { title: "Ramlila", text: "Dramatic folk reenactments of the life of Lord Rama, staged in community grounds for several nights leading up to the festival." },
                            { title: "Ravan Dahan", text: "The ceremonial burning of colossal effigies of Ravana, symbolizing the destruction of inner and outer evils." },
                            { title: "Vidyarambham", text: "In several regions, this day is chosen to initiate young children into their first lessons of reading and writing." }
                        ].map((item, idx) => (
                            <div key={idx} className="p-8 bg-[#171D3A] rounded-[24px] border border-white/5 group hover:border-[#E8A33D]/30 transition-all">
                                <h3 className="font-headline text-2xl text-[#E8A33D] mb-4 font-bold">{item.title}</h3>
                                <p className="text-[#9AA1C0] leading-relaxed font-medium">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="significance" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-8 text-white">New Beginnings</h2>
                    <div className="space-y-6">
                        <p className="text-[#9AA1C0] text-lg font-medium">Vijayadashami is considered exceptionally auspicious for starting new ventures, purchasing assets, and seeking blessings for success.</p>
                         <div className="not-prose my-10">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <ProductCard product={products.rajasthanKraftToran} />
                                <ProductCard product={products.handicraftsParadiseChowki} />
                                <ProductCard product={products.indianArtVillaThali} />
                            </div>
                        </div>
                    </div>
                </section>
            </article>
        );
    }
    
    return null;
}
