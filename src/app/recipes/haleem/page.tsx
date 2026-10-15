import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Haleem: The Silken Meat & Grain Stew Recipe | Utsavs",
  description: "Experience the soul of the Ramadan table. A rich, slow-cooked masterpiece of shredded meat and pounded grains.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/FFYkmm9T/HALEEM.webp', width: 1200, height: 800, alt: 'Haleem' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/FFYkmm9T/HALEEM.webp'],
  }
};

export default function HaleemPage() {
    const title = "Haleem";
    const story = "The soul of the Ramadan table. A rich, savory stew of meat, lentils, and pounded wheat, slow-cooked for hours until it reaches its iconic silk-like consistency. A true triumph of patience and spice.";
    const ingredientsSummary = ["Mutton/Chicken", "Broken Wheat", "Mixed Lentils", "Pure Ghee", "Garam Masala"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/FFYkmm9T/HALEEM.webp"
                hint="meat stew"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 500g Mutton, boneless & shredded</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Broken wheat (Dalia), soaked</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 cup Mixed lentils</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 4 tbsp Pure Ghee</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 tbsp Ginger-garlic paste</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Meat Cook", d: "Slow-cook the meat with ginger-garlic paste and whole spices until it is exceptionally tender. Shred the meat finely and set aside." },
                                { t: "The Grain Base", d: "Boil soaked wheat and lentils with a pinch of turmeric until completely mushy. Blend into a smooth, thick paste using a heavy-duty mixer." },
                                { t: "The Integration", d: "Combine the shredded meat and the lentil-wheat paste in a large pot. Add garam masala and a generous amount of pure ghee." },
                                { t: "The Ghotna", d: "This is the most critical step. Continuously mash and stir (ghotna) the mixture on low heat for 30 minutes until it becomes elastic and smooth." },
                                { t: "The Garnish", d: "Serve hot, topped with crispy fried onions (birista), fresh mint, ginger juliennes, and a vital squeeze of fresh lemon." }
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
