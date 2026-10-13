'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Utensils, Sparkles, MessageSquareQuote, CalendarDays, Leaf } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/product-data";

const recipes = [
    { name: "Ladoo", link: "/recipes/ladoo" },
    { name: "Kaju Katli", link: "/recipes/kaju-katli" },
    { name: "Gajar Ka Halwa", link: "/recipes/gajar-ka-halwa" },
]

const pageSections = [
    { id: "overview", title: "Overview", icon: BookOpen },
    { id: "five-days", title: "The Five Days", icon: CalendarDays },
    { id: "rituals", title: "Rituals", icon: Sparkles },
    { id: "recipes", title: "Recipes", icon: Utensils },
    { id: "gifting", title: "Gifting", icon: Sparkles },
    { id: "chants", title: "Chants", icon: MessageSquareQuote },
    { id: "eco-friendly", title: "Eco-Friendly", icon: Leaf },
];

export function DiwaliPageContent({ isSideNav = false, isContent = false }: { isSideNav?: boolean, isContent?: boolean }) {
    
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
                    <div className="space-y-6">
                        <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">The Luminous Celebration</h2>
                        <div className="space-y-6 text-[#9AA1C0] prose max-w-none text-lg leading-relaxed font-medium">
                            <p>Diwali, or Deepavali, the 'Festival of Lights', is India's most significant and radiant festival. Its name, from the Sanskrit 'Deepavali', means "row of lighted lamps," an image that captures the festival's essence. As autumn's dusk settles, countless 'diyas' (earthen lamps) flicker to life, each flame a powerful beacon of hope against the dark canvas of the night sky.</p>
                            <p>While it is most famously linked to the Ramayana—celebrating the triumphant return of Lord Rama to Ayodhya after 14 years of exile—its meaning is beautifully multifaceted across India. For many, it also marks the start of a new financial year and honors Goddess Lakshmi, the deity of wealth and prosperity.</p>
                        </div>
                    </div>
                </section>
                
                <section id="five-days" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-10 text-white">The Five Days of Diwali</h2>
                    <div className="grid gap-6">
                        {[
                            { title: "Day 1: Dhanteras", text: "The festivities begin with Dhanteras. 'Dhan' means wealth. On this day, homes are deep-cleaned and decorated to welcome Goddess Lakshmi. Traditionally, it is an auspicious time to purchase gold or new utensils." },
                            { title: "Day 2: Naraka Chaturdashi", text: "Also known as 'Choti Diwali', the second day celebrates Lord Krishna's victory over the demon Narakasura. The main ritual involves 'Abhyanga Snan', a sacred pre-dawn bath with aromatic oils." },
                            { title: "Day 3: Lakshmi Puja", text: "The most important day. Families gather for elaborate worship dedicated to Goddess Lakshmi. Homes are illuminated with diyas and intricate rangoli to invite prosperity." },
                            { title: "Day 4: Govardhan Puja", text: "Commemorates Lord Krishna lifting the Govardhan Hill to protect his people. In many regions, this marks the start of a new calendar year." },
                            { title: "Day 5: Bhai Dooj", text: "A day celebrating the bond between brothers and sisters. Sisters apply a 'tilak' and pray for their brother's longevity, while brothers vow lifelong protection." }
                        ].map((day, idx) => (
                            <div key={idx} className="p-8 bg-[#171D3A] rounded-[24px] border border-white/5 group hover:border-[#E8A33D]/30 transition-all">
                                <h3 className="font-headline text-2xl text-[#E8A33D] mb-4 font-bold">{day.title}</h3>
                                <p className="text-[#9AA1C0] leading-relaxed font-medium">{day.text}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="rituals" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-8 text-white">Rituals</h2>
                    <div className="space-y-6">
                        <p className="text-[#9AA1C0] prose max-w-none text-lg font-medium">Celebrating Diwali involves a series of beautiful rituals that fill the home with light and joy.</p>
                         <div className="not-prose my-10">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                <ProductCard product={products.rangoliMat} />
                                <ProductCard product={products.rajasthanKraftToran} />
                                <ProductCard product={products.jhGalleryCandleHolder} />
                                <ProductCard product={products.swahaCowGheeDiya} />
                            </div>
                        </div>
                    </div>
                </section>

                <section id="recipes" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-8 text-white">Sacred Flavors</h2>
                    <p className="mb-10 text-[#9AA1C0] text-lg font-medium">Diwali is a time for feasting, where kitchens come alive with the aroma of ghee and cardamom.</p>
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
                
                <section id="gifting" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-10 text-white text-center">Gifting Intelligence</h2>
                    <div className="space-y-12">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            <ProductCard product={products.omayFoodsWonderful} />
                            <ProductCard product={products.indianArtVillaCopperSet} />
                            <ProductCard product={products.haldiramKajuKatli} />
                        </div>
                    </div>
                </section>
                
                <section id="chants" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-8 text-white">Sacred Chants</h2>
                    <div className="grid gap-6">
                        <Card className="bg-white/5 border-white/10 p-8 rounded-[24px]">
                            <CardHeader className="p-0 mb-4">
                                <CardTitle className="text-[#E8A33D] font-bold">Lakshmi Mantra</CardTitle>
                                <p className="text-[10px] text-[#6E7495] uppercase tracking-widest font-bold">INVOKING PROSPERITY</p>
                            </CardHeader>
                            <CardContent className="p-0">
                                <p className="text-xl font-serif italic text-white/90">"Om Shreem Hreem Shreem Kamale Kamalalaye Praseed Praseed, Om Shreem Hreem Shreem Mahalakshmaye Namah"</p>
                            </CardContent>
                        </Card>
                    </div>
                </section>

                <section id="eco-friendly" className="scroll-mt-24">
                    <h2 className="font-headline text-3xl md:text-5xl font-bold mb-8 text-white">Conscious Celebration</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="p-8 border-l-2 border-[#4FD1C5] bg-[#4FD1C5]/5 rounded-r-2xl">
                            <h4 className="font-bold text-xl mb-3 text-white">Earthen Lamps</h4>
                            <p className="text-[#9AA1C0] font-medium">Choose traditional clay diyas over plastic or electric lights. They are biodegradable and support local artisans.</p>
                        </div>
                        <div className="p-8 border-l-2 border-[#4FD1C5] bg-[#4FD1C5]/5 rounded-r-2xl">
                            <h4 className="font-bold text-xl mb-3 text-white">Natural Rangoli</h4>
                            <p className="text-[#9AA1C0] font-medium">Use rice flour, turmeric, and fresh flower petals instead of synthetic, chemical-laden powders.</p>
                        </div>
                    </div>
                </section>
            </article>
        );
    }
    
    return null;
}
