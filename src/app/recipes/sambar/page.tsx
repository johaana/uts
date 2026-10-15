import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Sambar: Authentic South Indian Lentil Stew Recipe | Utsavs",
  description: "Master the aromatic cornerstone of South Indian feasts. A tangy and flavorful toor dal stew with tamarind and hand-ground spices.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/Th86vnRv/Sambar-Recipe.jpg', width: 1200, height: 800, alt: 'Sambar' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/Th86vnRv/Sambar-Recipe.jpg'],
  }
};

export default function SambarPage() {
    const title = "Sambar";
    const story = "The aromatic cornerstone of South Indian feasts. A tangy and flavorful lentil-based vegetable stew, perfected by the slow-release of tamarind and hand-ground spices.";
    const ingredientsSummary = ["Toor Dal", "Tamarind", "Sambar Powder", "Assorted Veggies", "Curry Leaves"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/Th86vnRv/Sambar-Recipe.jpg"
                hint="lentil vegetable stew"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Toor dal (pigeon peas)</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 cups Mixed cubed vegetables</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 Lemon-sized tamarind ball</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2-3 tbsp Sambar powder</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tbsp Ghee or oil</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Lentil Base", d: "Pressure cook toor dal with a pinch of turmeric until completely mushy. Whisk thoroughly until the dal is smooth and creamy; set aside." },
                                { t: "The Tamarind Extract", d: "Soak tamarind in warm water for 15 minutes. Squeeze to extract the juice, discarding the pulp. This tanginess is the foundation of the flavor profile." },
                                { t: "Vegetable Simmer", d: "Boil the mixed vegetables with the tamarind extract and sambar powder. Simmer until the vegetables are tender but have not lost their structural integrity." },
                                { t: "Merging the Layers", d: "Add the whisked dal to the boiling vegetables. Adjust the consistency with warm water. Let the sambar simmer for 10 minutes to allow the spices to penetrate." },
                                { t: "The Tadka", d: "Heat ghee in a small pan. Splutter mustard seeds, dried red chilies, and fresh curry leaves. Pour the sizzling tempering over the sambar and cover immediately." }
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
