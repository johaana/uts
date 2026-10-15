import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Meethe Chawal: Fragrant Saffron Sweet Pulao Recipe | Utsavs",
  description: "Celebrate Vasant Panchami with the golden scent of spring. Learn to make Meethe Chawal—a saffron-infused sweet pulao with ghee and roasted nuts.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/fWdSc7PG/Zarda-pulao.jpg', width: 1200, height: 800, alt: 'Meethe Chawal' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/fWdSc7PG/Zarda-pulao.jpg'],
  }
};

export default function MeetheChawalPage() {
    const title = "Meethe Chawal";
    const story = "The golden scent of spring. This saffron-infused sweet pulao (Zarda) is a signature of Vasant Panchami, celebrating the blooming yellow fields with the richness of ghee and nuts.";
    const ingredientsSummary = ["Basmati Rice", "Saffron milk", "Pure Ghee", "Cardamom", "Cashews"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/fWdSc7PG/Zarda-pulao.jpg"
                hint="sweet saffron rice"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Long-grain basmati</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 3/4 cup Sugar</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 tbsp Pure Ghee</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> Saffron in warm milk</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 whole Cloves & Cardamom</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "Rice Par-boil", d: "Cook basmati rice with whole spices in boiling water until it is exactly 80% done. It must have a firm center to handle the later sugar-syrup stage." },
                                { t: "The Syrup Base", d: "Heat ghee in a wide pan. Add sugar and a splash of water. Simmer until the sugar is fully dissolved and the syrup starts to bubble." },
                                { t: "Golden Infusion", d: "Stir in the saffron milk. The vibrant yellow color is the hallmark of the dish, symbolizing the mustard fields of Vasant Panchami." },
                                { t: "The Integration", d: "Gently fold the rice into the syrup. Use a flat spatula to avoid breaking the delicate grains. The rice will absorb the sugar and turn glossy." },
                                { t: "The Dum", d: "Cover tightly and cook on the lowest heat (Dum) for 10 minutes. This slow-infusion ensures every grain is perfectly sweetened and separated." }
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
