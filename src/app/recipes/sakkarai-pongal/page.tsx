import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Sakkarai Pongal: Sweet Harvest Rice Pudding Recipe | Utsavs",
  description: "Learn to make the soul of the Tamil harvest. A rich sweet rice and moong dal pudding offered to Surya, the Sun God.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/j2nb1MYh/sakkarai-pongal.webp', width: 1200, height: 800, alt: 'Sakkarai Pongal' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/j2nb1MYh/sakkarai-pongal.webp'],
  }
};

export default function SakkaraiPongalPage() {
    const title = "Sakkarai Pongal";
    const story = "The soul of the Tamil harvest. This sweet rice and lentil pudding is an offering of gratitude to the Sun God, Surya, symbolizing overflowing prosperity.";
    const ingredientsSummary = ["Raw Rice", "Moong Dal", "Jaggery", "Ghee", "Cashews"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/j2nb1MYh/sakkarai-pongal.webp"
                hint="sweet rice pudding"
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
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/4 cup Moong dal</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1.5 cups Powdered jaggery</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 4 tbsp Ghee</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 10-12 Fried cashews</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "Roasting the Lentils", d: "Dry roast moong dal on a low flame until it becomes fragrant and turns a light golden hue. This adds a depth of flavor to the final pudding." },
                                { t: "The Pressure Cook", d: "Combine the roasted dal and rice. Add 4 cups of water and pressure cook for 4-5 whistles until the mixture is very soft and easy to mash." },
                                { t: "The Jaggery Base", d: "Melt jaggery with 1/2 cup of water in a pan. Strain to remove impurities. Simmer the syrup for a few minutes until it thickens slightly." },
                                { t: "Incorporation", d: "Mash the rice-dal mixture gently and add the hot jaggery syrup. Stir continuously on low heat until the pongal thickens and becomes glossy." },
                                { t: "The Tempering", d: "Fry cashews and raisins in ghee until golden. Pour the entire tempering over the pongal. Stir in cardamom and a pinch of edible camphor for authenticity." }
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
