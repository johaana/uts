import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Dalma: Nutritious Odia Lentil & Vegetable Stew Recipe | Utsavs",
  description: "Learn how to make authentic Dalma. A staple of Lord Jagannath's Mahaprasad, balancing raw vegetables with robust ginger and ghee.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/1XjZgd9K/Dalma-jpg.webp', width: 1200, height: 800, alt: 'Dalma' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/1XjZgd9K/Dalma-jpg.webp'],
  }
};

export default function DalmaPage() {
    const title = "Dalma";
    const story = "The nutritious heart of Odisha. This unique lentil and vegetable stew is a staple of the Jagannath Temple's Mahaprasad, balancing raw banana, papaya, and pumpkin with a robust ginger-ghee tempering.";
    const ingredientsSummary = ["Toor Dal", "Raw Banana", "Papaya", "Ginger", "Grated Coconut"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/1XjZgd9K/Dalma-jpg.webp"
                hint="lentil stew"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Toor dal, washed</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 cups Mixed veggies (Papaya, Pumpkin, Raw Banana)</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tbsp Ginger, grated</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/4 cup Fresh grated coconut</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 tbsp Ghee</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Cook", d: "Pressure cook the dal and vegetables together with turmeric and salt until both are tender. The vegetables should be soft but not mashed." },
                                { t: "Consistency", d: "Once cooked, mash a few pieces of dal and vegetables with a ladle to thicken the base while keeping most chunks intact." },
                                { t: "The Tempering", d: "Heat ghee. Splutter cumin seeds and dry red chilies. Add the grated ginger and sauté until the raw aroma is replaced by a warm fragrance." },
                                { t: "Infusion", d: "Pour the sizzling tempering over the cooked stew. Immediately add the grated coconut and a pinch of roasted cumin-chili powder." },
                                { t: "The Rest", d: "Simmer for 2 minutes on low heat. Allow the Dalma to sit covered for 5 minutes before serving with steamed rice." }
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
