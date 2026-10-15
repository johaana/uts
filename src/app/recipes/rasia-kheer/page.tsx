import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Rasia Kheer: Sacred Chhath Puja Rice Pudding Recipe | Utsavs",
  description: "Learn to make Rasia, the essential jaggery rice pudding prepared for Kharna. A rich, earthy caramel-colored offering for Chhath Puja.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/d1N07T3K/thekua1.webp', width: 1200, height: 800, alt: 'Rasia Kheer' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/d1N07T3K/thekua1.webp'],
  }
};

export default function RasiaKheerPage() {
    const title = "Rasia Kheer";
    const story = "A special rice pudding made with jaggery instead of sugar, Rasia is a key 'prasad' prepared during the Kharna day of Chhath Puja, representing spiritual fulfillment.";
    const ingredientsSummary = ["Raw Rice", "Full-fat Milk", "Jaggery", "Cardamom", "Mixed Nuts"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/d1N07T3K/thekua1.webp"
                hint="jaggery rice pudding"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 litre Full-fat milk</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 cup Rice, soaked</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 3/4 cup Jaggery, grated</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 tsp Cardamom powder</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> Handful of chopped Nuts</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "Milk Boil", d: "In a heavy-bottomed pot, bring the milk to a rolling boil. Use full-fat milk for the most traditional and creamy consistency." },
                                { t: "The Cook", d: "Add soaked rice. Simmer on low-medium heat, stirring frequently to prevent sticking, until the rice is completely soft and the milk thickens." },
                                { t: "The Cool", d: "Turn off the heat. Let the kheer cool for 10 minutes. This critical pause prevents the milk from curdling when the jaggery is added." },
                                { t: "The Sweetening", d: "Stir in the grated jaggery until it dissolves completely, turning the kheer into a beautiful, earthy caramel color." },
                                { t: "The Finish", d: "Add cardamom powder and chopped nuts. Serve warm as a blessed offering or chilled as a refreshing festive dessert." }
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
