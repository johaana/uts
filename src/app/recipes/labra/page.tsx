'use client';

import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";

export default function LabraPage() {
    const title = "Labra";
    const story = "The architectural medley of Bengal. This complex mixed vegetable curry uses 'Panch Phoron' and mustard oil to unify diverse textures into a singular, celebratory offering.";
    const ingredientsSummary = ["Pumpkin", "Eggplant", "Sweet Potato", "Mustard Oil", "Panch Phoron"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/GmnJ5kP3/nilendrajyoti-halder-v32-Ac-NJ4-Q-Q-unsplash.jpg"
                hint="mixed vegetable curry"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 3 cups Mixed cubed veggies</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 tbsp Mustard oil</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tsp Panch Phoron</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tbsp Ginger paste</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tsp Cumin powder</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Tempering", d: "Heat mustard oil until it smokes. Add panch phoron and whole red chilies. The pungent oil is the base of the Labra flavor." },
                                { t: "The Sauté", d: "Add the hardest vegetables first (potatoes, raw banana). Sauté for 5 minutes before adding the softer ones like pumpkin and eggplant." },
                                { t: "Spice Infusion", d: "Add ginger paste, turmeric, and cumin powder. Mix well, ensuring each vegetable piece is glazed in the spice-infused oil." },
                                { t: "The Slow Steam", d: "Cover and cook on the lowest possible flame. The vegetables should release their own moisture; avoid adding extra water." },
                                { t: "The Mash", d: "Once tender, mash a few pieces of pumpkin to thicken the sauce. Finish with a drizzle of ghee and a sprinkle of sugar for balance." }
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
