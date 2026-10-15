'use client';

import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";

export default function RumCakePage() {
    const title = "Classic Rum Cake";
    const story = "A rich, moist, and boozy fruit cake is the heart of Christmas celebrations. This recipe is packed with rum-soaked dried fruits, nuts, and warm spices.";
    const ingredientsSummary = ["Mixed Fruits", "Dark Rum", "Walnuts", "Mixed Spices", "Brown Sugar"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/PxRHKB9x/rum-cake.webp"
                hint="rum cake"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 cups Mixed dried fruits</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Dark Rum</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1.5 cups All-purpose flour</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Unsalted butter</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Brown sugar</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 3 Large eggs</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Infusion", d: "Months or at least 24 hours before baking, soak mixed fruits in dark rum. This is the secret to the cake's legendary depth and moisture." },
                                { t: "The Foundation", d: "Whisk flour with baking powder, salt, and mixed spices (cinnamon, nutmeg, cloves). These aromatics define the Christmas profile." },
                                { t: "Creaming", d: "Beat butter and brown sugar until light. Add eggs one by one, ensuring each is fully incorporated before the next to prevent curdling." },
                                { t: "The Assembly", d: "Fold in the flour mixture gently, followed by the rum-soaked fruits and chopped walnuts. The batter should be thick and heavy." },
                                { t: "Slow Bake", d: "Bake at 160°C for 90-120 minutes. Allow to cool completely in the pan. The flavor improves significantly after resting for a few days." }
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
