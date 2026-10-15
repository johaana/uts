import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Aloo Gobi: Classic Indian Soul Food Recipe | Utsavs",
  description: "Learn how to make the ultimate Aloo Gobi. A perfect balance of potatoes, cauliflower, and aromatic spices.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/tCc2Qh60/aloo-gobi.jpg', width: 1200, height: 800, alt: 'Aloo Gobi' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/tCc2Qh60/aloo-gobi.jpg'],
  }
};

export default function AlooGobiPage() {
    const title = "Aloo Gobi";
    const story = "The ultimate Indian soul food. This classic North Indian dry curry perfectly balances the earthiness of potatoes (aloo) with the sweetness of cauliflower (gobi), tied together by the warmth of turmeric and cumin.";
    const ingredientsSummary = ["Potatoes", "Cauliflower", "Ginger", "Cumin", "Turmeric"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/tCc2Qh60/aloo-gobi.jpg"
                hint="cauliflower potato"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 medium Cauliflower (florets)</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 large Potatoes, cubed</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tbsp Ginger-garlic paste</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tsp Cumin seeds</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 tsp Turmeric powder</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tsp Red chili powder</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Sizzle", d: "Heat oil in a heavy-bottomed pan. Add cumin seeds and let them splutter. Add onions and sauté until translucent and slightly golden." },
                                { t: "Aromatic Base", d: "Add ginger-garlic paste and sauté until the raw aroma vanishes. Add turmeric, chili powder, and coriander powder; stir briefly." },
                                { t: "The Vegetables", d: "Add the potato cubes and cauliflower florets. Toss gently to ensure every piece is coated with the spiced oil." },
                                { t: "The Slow Cook", d: "Cover and cook on a low flame. The steam trapped inside will cook the vegetables in their own juices, preserving the flavor." },
                                { t: "The Finish", d: "Once tender, open the lid and sauté on high for 2 minutes to crisp the edges. Garnish with fresh coriander and a squeeze of lime." }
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
