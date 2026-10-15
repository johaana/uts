import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Chicken Biryani: A Royal and Aromatic Masterpiece | Utsavs",
  description: "Discover the secrets of a perfect slow-cooked (dum) biryani. Fragrant long-grain basmati layered with succulent marinated chicken.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/BQxh45tk/Mutton-Biryani.png', width: 1200, height: 800, alt: 'Chicken Biryani' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/BQxh45tk/Mutton-Biryani.png'],
  }
};

export default function BiryaniPage() {
    const title = "Chicken Biryani";
    const story = "A royal and aromatic masterpiece. This slow-cooked (dum) biryani layers long-grain basmati rice with succulent marinated chicken and caramelized onions, creating a symphony of flavors that defines festive feasting.";
    const ingredientsSummary = ["Basmati Rice", "Chicken", "Saffron", "Caramelized Onions", "Ghee"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/BQxh45tk/Mutton-Biryani.png"
                hint="chicken biryani"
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
                                    <p className="text-[11px] font-bold text-white/40 uppercase">The Marinade</p>
                                    <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 500g Chicken, bone-in</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Thick yogurt</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 tbsp Ginger-garlic paste</li>
                                    </ul>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-[11px] font-bold text-white/40 uppercase">The Grain</p>
                                    <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 cups Basmati rice, soaked</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> Saffron soaked in warm milk</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> Whole spices (Cardamom, Cloves, Cinnamon)</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Marinade", d: "Combine chicken with yogurt and ground spices. Let it rest for at least 2 hours. This ensures the flavors penetrate deep into the bone." },
                                { t: "Rice Par-boil", d: "Boil the rice with whole spices and salt until it is exactly 70% cooked (it should still have a bite). Drain immediately and spread out." },
                                { t: "The Base Cook", d: "In a heavy pot, cook the marinated chicken in ghee until it is almost done. Do not over-dry; keep a small amount of thick gravy." },
                                { t: "The Layering", d: "Layer the rice over the chicken. Top with fried onions, mint, coriander, and saffron milk. The visual contrast of colors is essential." },
                                { t: "The Dum", d: "Seal the pot with a heavy lid and cook on a very low flame for 20 minutes. This steam-infusion (dum) process melds the aromas into a single profile." }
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
