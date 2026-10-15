import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Ukadiche Modak: Steamed Sweet Dumpling Recipe | Utsavs",
  description: "The favorite offering of Lord Ganesha. Master the art of making perfectly steamed rice-flour modaks filled with coconut and jaggery.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/ZYv7DzmT/ukadiche-modak-recipe.jpg', width: 1200, height: 800, alt: 'Ukadiche Modak' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/ZYv7DzmT/ukadiche-modak-recipe.jpg'],
  }
};

export default function ModakPage() {
    const title = "Ukadiche Modak";
    const story = "The favorite offering of Lord Ganesha. These steamed rice-flour dumplings enclose a heavenly secret of molten jaggery and fresh coconut, symbolizing the sweetness of wisdom.";
    const ingredientsSummary = ["Rice Flour", "Fresh Coconut", "Jaggery", "Cardamom", "Ghee"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/ZYv7DzmT/ukadiche-modak-recipe.jpg"
                hint="steamed dumplings"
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
                                    <p className="text-[11px] font-bold text-white/40 uppercase">The Filling</p>
                                    <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1.5 cups Freshly grated coconut</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Jaggery, powdered</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/4 tsp Nutmeg powder</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 tsp Cardamom powder</li>
                                    </ul>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-[11px] font-bold text-white/40 uppercase">The Outer Shell</p>
                                    <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup fine Rice flour</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1.5 cups Water</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tsp Ghee</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Filling", d: "In a heavy pan, combine coconut and jaggery. Cook on low heat until the jaggery melts and the mixture thickens into a sticky mass. Stir in nutmeg and cardamom; set aside to cool." },
                                { t: "The Dough (Ukad)", d: "Bring water and ghee to a rolling boil. Turn the heat to low and add rice flour quickly. Mix well to form a lump-free mass. Cover and let it steam in its own heat for 3-5 minutes." },
                                { t: "The Kneading", d: "Transfer the warm dough to a plate. While still hot, knead it with greased palms until it becomes exceptionally smooth and soft. This is key to a crack-free shell." },
                                { t: "The Shaping", d: "Pinch a ball of dough, flatten it into a thin disc, and fill the center. Carefully pleat the edges and bring them together at the top to form the iconic teardrop shape." },
                                { t: "The Steaming", d: "Steam the modaks in a steamer lined with a banana leaf or greased plate for 10-12 minutes. The shells should look pearly and glossy when done." }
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
