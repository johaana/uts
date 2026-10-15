import { ShareButtons } from "@/components/ShareButtons";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import Image from "next/image";
import type { Metadata } from 'next';
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Atta Pinni: Wholesome Punjabi Winter Sweet Recipe | Utsavs",
  description: "Make authentic Atta Pinni at home. A nutrient-dense winter treat from Punjab made with whole wheat flour, ghee, and jaggery.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/q77CyPfw/Pinni1.webp', width: 1200, height: 800, alt: 'Atta Pinni' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/q77CyPfw/Pinni1.webp'],
  }
};

export default function PinniPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <div className="container mx-auto px-6 py-12 md:py-24">
                <Card className="bg-[#171D3A] border-white/10 rounded-[40px] overflow-hidden text-left shadow-2xl">
                    <CardHeader className="p-8 md:p-16">
                        <div className="flex flex-col lg:flex-row gap-12 items-center">
                            <div className="flex-1 space-y-6">
                                <h1 className="font-headline text-4xl md:text-7xl font-bold text-white leading-none">Atta Pinni</h1>
                                <p className="text-xl text-[#9AA1C0] leading-relaxed font-medium italic">"A nutrient-dense and delicious sweet from Punjab, Pinni is a traditional winter delight made with whole wheat flour, ghee, jaggery, and nuts. It's a perfect treat for Lohri."</p>
                            </div>
                            <div className="w-full lg:w-[400px] relative aspect-[4/3] rounded-[32px] overflow-hidden">
                                <Image src="https://i.postimg.cc/q77CyPfw/Pinni1.webp" alt="Pinni" fill className="object-cover" data-ai-hint="wheat sweet" />
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-8 md:p-16 pt-0">
                        <div className="border-t border-white/5 pt-12">
                            <div className="grid md:grid-cols-3 gap-12">
                                <div className="md:col-span-1 space-y-6">
                                    <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients</h3>
                                    <ul className="space-y-3 text-[#9AA1C0] text-sm font-medium">
                                        <li className="flex items-center gap-3"><Check className="text-[#4FD1C5] w-4 h-4 shrink-0" />2 cups Whole wheat flour</li>
                                        <li className="flex items-center gap-3"><Check className="text-[#4FD1C5] w-4 h-4 shrink-0" />1 cup Ghee</li>
                                        <li className="flex items-center gap-3"><Check className="text-[#4FD1C5] w-4 h-4 shrink-0" />1.5 cups Jaggery, powdered</li>
                                        <li className="flex items-center gap-3"><Check className="text-[#4FD1C5] w-4 h-4 shrink-0" />1/2 cup Mixed nuts, chopped</li>
                                        <li className="flex items-center gap-3"><Check className="text-[#4FD1C5] w-4 h-4 shrink-0" />1/4 cup Edible gum (gond)</li>
                                        <li className="flex items-center gap-3"><Check className="text-[#4FD1C5] w-4 h-4 shrink-0" />1 tsp Cardamom powder</li>
                                    </ul>
                                </div>
                                <div className="md:col-span-2 space-y-6">
                                    <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Instructions</h3>
                                    <ol className="space-y-8 list-none p-0">
                                        {[
                                            { t: "The Crunch", d: "If using edible gum (gond), heat 2 tbsp of ghee and fry the crystals until they puff up. Crush into a powder." },
                                            { t: "The Slow Roast", d: "In a heavy pan, heat the remaining ghee. Add the wheat flour and roast on a low flame for 25-30 minutes." },
                                            { t: "Golden Aroma", d: "Stir continuously until the flour turns a deep golden brown and emits a rich, buttery fragrance." },
                                            { t: "The Infusion", d: "Turn off heat. Add powdered jaggery, nuts, and cardamom. Mix while hot so the jaggery melts and combines." },
                                            { t: "The Shaping", d: "While warm, take small portions and press firmly into round balls. Let them cool completely before storing." }
                                        ].map((step, i) => (
                                            <li key={i} className="flex gap-6 items-start group">
                                                <span className="font-mono text-xl font-bold text-[#E8A33D]/40 group-hover:text-[#E8A33D] transition-colors">{String(i + 1).padStart(2, '0')}</span>
                                                <div className="space-y-1">
                                                    <h4 className="font-bold text-white text-lg">{step.t}</h4>
                                                    <p className="text-[#9AA1C0] leading-relaxed font-medium">{step.d}</p>
                                                </div>
                                            </li>
                                        ))}
                                    </ol>
                                </div>
                            </div>
                        </div>
                        <div className="mt-16 pt-12 border-t border-white/5">
                            <ShareButtons title="Atta Pinni Recipe" />
                        </div>
                    </CardContent>
                </Card>
            </div>
            <Footer />
        </div>
    );
}
