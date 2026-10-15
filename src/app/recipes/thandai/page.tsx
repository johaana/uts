import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Thandai: Aromatic Cold Festive Beverage Recipe | Utsavs",
  description: "The official drink of Holi. Learn how to make refreshing Thandai with a blend of almonds, fennel, melon seeds, and rose petals.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/Y04CQqLL/Thandai.webp', width: 1200, height: 800, alt: 'Thandai' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/Y04CQqLL/Thandai.webp'],
  }
};

export default function ThandaiPage() {
    const title = "Thandai";
    const story = "The official drink of Holi, Thandai is a refreshing and aromatic cold beverage made with a blend of nuts, seeds, and spices, perfect for cooling down during the colorful festivities.";
    const ingredientsSummary = ["Full-fat Milk", "Almonds & Cashews", "Melon Seeds", "Fennel Seeds", "Rose Petals"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/Y04CQqLL/Thandai.webp"
                hint="holi drink"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/4 cup Almonds & Cashews</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 tbsp Melon & Poppy seeds</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tbsp Fennel seeds</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 cup Sugar</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 litre Milk, chilled</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> Dried Rose Petals</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Soak", d: "Soak nuts, seeds, and fennel in warm water for 2-3 hours. This softens the fibers and allows for a perfectly smooth paste." },
                                { t: "The Paste", d: "Grind the soaked ingredients with rose petals and peppercorns into an exceptionally fine, fragrant paste. Add a little milk if needed." },
                                { t: "Sweetened Milk", d: "Whisk chilled milk with sugar and saffron until the sugar is fully dissolved. Use full-fat milk for the most authentic experience." },
                                { t: "Integration", d: "Combine the paste with the milk. Whisk vigorously. Strain the mixture through a fine sieve to remove any remaining coarse particles." },
                                { t: "The Chill", d: "Refrigerate for at least 2 hours before serving. Serve in glasses garnished with more rose petals and slivered nuts." }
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
