import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Puran Poli: Traditional Maharashtrian Sweet Flatbread Recipe | Utsavs",
  description: "Learn the secrets to paper-thin Puran Poli. A festive sweet flatbread stuffed with a luscious mixture of chana dal and jaggery.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/jj8gBsCj/puranpoli.jpg', width: 1200, height: 800, alt: 'Puran Poli' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/jj8gBsCj/puranpoli.jpg'],
  }
};

export default function PuranPoliPage() {
    const title = "Puran Poli";
    const story = "A paper-thin parcel of festive joy. This classic sweet flatbread from Maharashtra balances the heartiness of lentils with the warmth of nutmeg and cardamom.";
    const ingredientsSummary = ["Chana Dal", "Jaggery", "Wheat Flour", "Nutmeg", "Pure Ghee"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/jj8gBsCj/puranpoli.jpg"
                hint="sweet flatbread"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <p className="text-[11px] font-bold text-white/40 uppercase">The Puran (Stuffing)</p>
                                    <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Chana dal, washed</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Jaggery, grated</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tsp Cardamom powder</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 tsp Nutmeg powder</li>
                                    </ul>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-[11px] font-bold text-white/40 uppercase">The Poli (Covering)</p>
                                    <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 cups Whole wheat flour</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/4 tsp Turmeric powder</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 tbsp Oil</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> Ghee for roasting</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "Cook the Dal", d: "Pressure cook chana dal until very soft but not mushy. Drain excess water (save this for Katachi Amti). Mash the dal thoroughly while still warm." },
                                { t: "Prepare the Puran", d: "Heat the mashed dal with jaggery in a pan. Cook until the mixture thickens and leaves the sides. Stir in nutmeg and cardamom. Once cool, grind to a fine, smooth paste." },
                                { t: "Knead the Dough", d: "Combine flour, turmeric, and oil. Add water gradually to knead a very soft, elastic dough. Let it rest for 30-40 minutes to develop gluten." },
                                { t: "The Stuffing", d: "Take a ball of dough, flatten it slightly, and place an equal-sized ball of Puran in the center. Seal the edges carefully, ensuring no air is trapped." },
                                { t: "Rolling and Roasting", d: "Roll the stuffed ball into a thin flatbread. Roast on a hot griddle (tawa) with generous amounts of ghee until golden brown spots appear on both sides." }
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
