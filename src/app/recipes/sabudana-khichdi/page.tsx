'use client';

import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";

export default function SabudanaKhichdiPage() {
    const title = "Sabudana Khichdi";
    const story = "A popular Indian dish made with soaked tapioca pearls (sabudana), it's a favorite choice for fasting days (vrat) during festivals like Navratri and Maha Shivaratri.";
    const ingredientsSummary = ["Tapioca Pearls", "Crushed Peanuts", "Potatoes", "Green Chilies", "Pure Ghee", "Lemon Juice"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/3wRdZZ1y/sabudana-khichdi.jpg"
                hint="tapioca pearl dish"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Sabudana, soaked</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 cup Roasted crushed peanuts</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 medium Potatoes, cubed</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 tbsp Pure Ghee</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> Rock salt (Sendha Namak)</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> Fresh Coriander</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Soak", d: "Wash sabudana until water is clear. Soak in minimal water for 4-5 hours. The pearls must be soft yet perfectly separate when pressed." },
                                { t: "Nutty Prep", d: "Roast peanuts, skin them, and coarsely crush. Mix these with the soaked sabudana and rock salt; this ensures even distribution of flavors." },
                                { t: "The Tempering", d: "Heat ghee. Add cumin and green chilies. Add potato cubes and sauté until they are golden brown and fully cooked." },
                                { t: "The Fusion", d: "Add the sabudana-peanut mix. Cook on low heat, stirring gently, until the pearls turn translucent. Do not over-stir to avoid mashing." },
                                { t: "The Finish", d: "Turn off heat. Add fresh lemon juice and coriander. The acidity balances the richness of the ghee and peanuts perfectly." }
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
