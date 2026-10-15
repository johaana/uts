'use client';

import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";

export default function LadooPage() {
    const title = "Besan Ladoo";
    const story = "The ultimate Indian comfort sweet. These aromatic, golden globes of roasted gram flour and ghee are a signature of Diwali, representing the warmth of home.";
    const ingredientsSummary = ["Gram Flour", "Pure Ghee", "Sugar", "Cardamom", "Almonds"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/9MkWX5gm/Besan-Laddoo.webp"
                hint="gram flour ladoo"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 cups Besan (coarse gram flour)</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 3/4 cup Pure Ghee</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Boora or powdered sugar</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 tsp Cardamom powder</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> Sliced almonds for garnish</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Roasting", d: "Heat ghee in a heavy-bottomed pan. Add the besan and roast on a continuous low flame. This is a meditative process that takes 20-30 minutes." },
                                { t: "Color and Aroma", d: "Stir constantly until the besan turns a deep golden brown and releases a nutty, buttery fragrance. The mixture will start to feel lighter and slightly liquidy." },
                                { t: "Cooling Phase", d: "Turn off the heat and transfer the mixture to a large bowl. Let it cool until it is warm to the touch, but not hot. Adding sugar to hot besan will make it melt." },
                                { t: "Incorporation", d: "Add the sugar and cardamom powder. Use your hands to mix thoroughly, ensuring the sugar is evenly distributed through the roasted flour." },
                                { t: "The Roll", d: "Pinch small portions and roll them firmly between your palms to form tight, round balls. Press a slice of almond onto each globe while still warm." }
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
