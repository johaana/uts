import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Bhoger Khichuri: Bengali Temple Style Khichdi Recipe | Utsavs",
  description: "Authentic Bhoger Khichuri recipe as served during Durga Puja. A sacred, no-onion, no-garlic mix of roasted moong dal and Gobindobhog rice.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/GmnJ5kP3/nilendrajyoti-halder-v32-Ac-NJ4-Q-Q-unsplash.jpg', width: 1200, height: 800, alt: 'Bhoger Khichuri' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/GmnJ5kP3/nilendrajyoti-halder-v32-Ac-NJ4-Q-Q-unsplash.jpg'],
  }
};

export default function KhichuriPage() {
    const title = "Bhoger Khichuri";
    const story = "The heart of any Durga Puja celebration. This Bengali-style khichdi is a no-onion, no-garlic recipe made with roasted moong dal and gobindobhog rice, offered as 'bhog' to the Goddess.";
    const ingredientsSummary = ["Gobindobhog Rice", "Moong Dal", "Potatoes", "Cauliflower", "Ginger"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/GmnJ5kP3/nilendrajyoti-halder-v32-Ac-NJ4-Q-Q-unsplash.jpg"
                hint="bengali khichdi"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Gobindobhog rice</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Roasted moong dal</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Cauliflower florets</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 medium Potatoes, cubed</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 tbsp Pure Ghee</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tbsp Ginger paste</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Dal Roast", d: "Dry roast moong dal until it turns aromatic and golden brown. This depth of flavor is essential for the authentic temple taste." },
                                { t: "The Sauté", d: "Heat ghee and fry cauliflower and potatoes separately until golden. Remove and set aside to maintain their texture." },
                                { t: "The Base", d: "In the remaining ghee, add whole spices, cumin, and ginger paste. Sauté until the raw aroma vanishes." },
                                { t: "The Simmer", d: "Add washed rice and dal. Pour in 6 cups of warm water. Simmer covered until the grains are 80% cooked." },
                                { t: "The Finish", d: "Add the fried vegetables and green peas. Cook until completely soft and mushy. Garnish with a final dollop of ghee." }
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
