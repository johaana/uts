'use client';

import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";

export default function AvialPage() {
    const title = "Avial";
    const story = "The undisputed star of the Onam Sadya. A brilliant medley of seasonal vegetables cooked in a creamy, tangy ground coconut and yogurt gravy, finished with virgin coconut oil.";
    const ingredientsSummary = ["Mixed Vegetables", "Grated Coconut", "Yogurt", "Coconut Oil", "Curry Leaves"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/MpJpjw6X/Aviyal.webp"
                hint="vegetable stew"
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
                                    <p className="text-[11px] font-bold text-white/40 uppercase">The Produce</p>
                                    <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 cups Mixed veggies (Yam, Carrot, Drumstick, Raw Banana)</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 tsp Turmeric powder</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 cup Thick whisked yogurt</li>
                                    </ul>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-[11px] font-bold text-white/40 uppercase">The Coconut Base</p>
                                    <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Fresh grated coconut</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 3 Green chilies</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tsp Cumin seeds</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "Uniform Cut", d: "Slice all vegetables into uniform strips (2 inches long). This ensures they cook evenly and gives Avial its traditional structured look." },
                                { t: "The Cook", d: "Boil the vegetables with turmeric and salt in minimal water. They should be tender but hold their shape firmly; do not overcook into a mash." },
                                { t: "The Grinding", d: "Grind coconut, green chilies, and cumin into a coarse, dry paste. Use the pulse mode; do not add water." },
                                { t: "The Fusion", d: "Add the coconut paste to the cooked vegetables. Mix very gently and cook on low heat for 5 minutes until the raw aroma of cumin vanishes." },
                                { t: "The Finish", d: "Turn off the heat. Fold in the whisked yogurt and immediately drizzle with virgin coconut oil and fresh curry leaves. Cover for 5 minutes before serving." }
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
