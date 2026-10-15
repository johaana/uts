import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Tilgul Ladoo: Sweet Makar Sankranti Sesame Balls Recipe | Utsavs",
  description: "Celebrate Makar Sankranti with Tilgul Ladoos. A classic mixture of roasted sesame and jaggery, shared with the message of speaking sweet words.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/hGMcQJ0V/tilgul.webp', width: 1200, height: 800, alt: 'Tilgul Ladoo' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/hGMcQJ0V/tilgul.webp'],
  }
};

export default function TilgulPage() {
    const title = "Tilgul Ladoo";
    const story = "A traditional Maharashtrian sweet for Makar Sankranti, these ladoos made from sesame seeds (til) and jaggery (gul) are exchanged with the message 'Eat tilgul and speak sweet words'.";
    const ingredientsSummary = ["Sesame Seeds", "Jaggery", "Roasted Peanuts", "Grated Coconut", "Pure Ghee"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/hGMcQJ0V/tilgul.webp"
                hint="sesame ladoo"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup White sesame seeds</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Jaggery, grated</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/4 cup Roasted peanuts</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tbsp Ghee</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 tsp Cardamom powder</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Dry Roast", d: "Roast sesame seeds on low heat until they are light brown and release an aromatic, nutty scent. Do not over-roast to avoid bitterness." },
                                { t: "Jaggery Melt", d: "Heat ghee in a pan. Add jaggery and cook until it melts and becomes bubbly. Test by dropping a bit in water; it should form a soft ball." },
                                { t: "The Mix", d: "Quickly stir in the roasted sesame, peanuts, and coconut. Speed is essential as the jaggery will start to set almost immediately." },
                                { t: "The Roll", d: "While the mixture is still hot, grease your palms and shape into round balls. Work quickly before the jaggery hardens." },
                                { t: "The Set", d: "Let the ladoos cool completely. They will become firm and crunchy, perfect for sharing the sweet spirit of Makar Sankranti." }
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
