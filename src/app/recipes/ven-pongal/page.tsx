import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Ven Pongal: Savory South Indian Rice & Lentil Recipe | Utsavs",
  description: "Master the comforting Ven Pongal. A savory rice and moong dal dish tempered with ghee, black pepper, cumin, and crunchy cashews.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/5001BxPT/Ven-Pongal.webp', width: 1200, height: 800, alt: 'Ven Pongal' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/5001BxPT/Ven-Pongal.webp'],
  }
};

export default function VenPongalPage() {
    const title = "Ven Pongal";
    const story = "A savory and comforting South Indian dish made from rice and moong dal, tempered with ghee, cumin, peppercorns, and cashews. A key dish for the Pongal festival.";
    const ingredientsSummary = ["Raw Rice", "Moong Dal", "Pure Ghee", "Cumin Seeds", "Black Peppercorns", "Cashews"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/5001BxPT/Ven-Pongal.webp"
                hint="savory rice pudding"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Raw rice</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 cup Moong dal</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 3 tbsp Pure Ghee</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tsp Cumin seeds</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 10-12 Cashews</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Roast", d: "Dry roast moong dal until aromatic. Combine with washed rice and 4 cups of water. Pressure cook until both are soft and mushy." },
                                { t: "The Mash", d: "Once pressure releases, mash the rice-dal mix thoroughly while hot to achieve a smooth, porridge-like consistency." },
                                { t: "The Tempering", d: "Heat ghee in a small pan. Splutter cumin seeds and peppercorns. Add cashews and fry until they are a beautiful golden brown." },
                                { t: "Aromatic Infusion", d: "Add ginger and curry leaves. Sauté for a few seconds. This sizzling tempering is the soul of the dish." },
                                { t: "The Finish", d: "Pour the tempering over the pongal. Mix well and serve immediately with coconut chutney and hot sambar." }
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
            </RecipeBody>
        </RecipeCardLayout>
    );
}
