import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Poda Pitha: Sacred Baked Rice Cake Recipe | Utsavs",
  description: "Learn to make Lord Jagannath's favorite Poda Pitha. A traditional slow-cooked, baked rice cake from Odisha with the signature 'burnt' edges.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/zXQJ3yv1/podapitha.jpg', width: 1200, height: 800, alt: 'Poda Pitha' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/zXQJ3yv1/podapitha.jpg'],
  }
};

export default function PodaPithaPage() {
    const title = "Poda Pitha";
    const story = "The favorite food of Lord Jagannath, Poda Pitha is a slow-cooked, baked rice cake from Odisha, traditionally prepared for the Rath Yatra festival.";
    const ingredientsSummary = ["Raw Rice", "Urad Dal", "Grated Coconut", "Jaggery", "Pure Ghee", "Cardamom"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/zXQJ3yv1/podapitha.jpg"
                hint="baked rice cake"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Rice, soaked overnight</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 cup Urad dal, soaked</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Grated coconut</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 3/4 cup Jaggery, powdered</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 tbsp Ghee</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> Cashews and Raisins</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Ferment", d: "Grind soaked rice and urad dal into a thick, coarse batter. Allow it to ferment for 6-8 hours; this creates the pitha's unique airy texture." },
                                { t: "The Sweet Mix", d: "Fold in grated coconut, jaggery, cardamom, and nuts. The jaggery will dissolve into the batter, giving it a deep tan color." },
                                { t: "The Preparation", d: "Traditionally, a pot is lined with banana leaves. For home baking, grease a heavy-bottomed pan or pressure cooker with plenty of ghee." },
                                { t: "Slow Bake", d: "Pour the batter and cook on an extremely low flame for 45-60 minutes. The 'Poda' (burnt) edges are the hallmark of this sacred cake." },
                                { t: "The Reveal", d: "The cake is done when a skewer comes out clean and the top is caramelized. Let it cool completely before slicing to maintain its structure." }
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
