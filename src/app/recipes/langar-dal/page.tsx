'use client';

import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";

export default function LangarDalPage() {
    const title = "Langarwali Dal";
    const story = "The taste of selfless service. This hearty, slow-cooked mix of split black and Bengal gram is the soul of the community kitchen, defined by its simplicity and depth.";
    const ingredientsSummary = ["Split Black Gram", "Chana Dal", "Ginger", "Tomatoes", "Ghee"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/d0qQ49TY/Langar-Wali-Dal.jpg"
                hint="lentil curry"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 cup Urad dal</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 cup Chana dal</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tbsp Ginger-garlic paste</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 large Tomatoes, chopped</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 tbsp Pure Ghee</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Soak", d: "Wash and soak both lentils for at least 30 minutes. This ensures they cook at a similar rate and achieve a creamy texture." },
                                { t: "The Pressure Cook", d: "Boil with turmeric and salt until the lentils are completely soft and starting to break down naturally." },
                                { t: "The Masala", d: "In a pan, sauté onions until golden brown. Add ginger-garlic paste and tomatoes; cook until the oil separates." },
                                { t: "The Fusion", d: "Pour the masala into the cooked dal. Simmer for 15 minutes on low heat, allowing the base to thicken into a rich stew." },
                                { t: "The Tadka", d: "Finish with a sizzling tempering of cumin and red chilies in ghee. Garnish with fresh coriander and serve with love." }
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
