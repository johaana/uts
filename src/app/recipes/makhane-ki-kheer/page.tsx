import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Makhane ki Kheer: Nourishing Fox Nut Pudding Recipe | Utsavs",
  description: "The ultimate festive fasting treat. Learn to make creamy Makhane ki Kheer with slow-simmered milk, saffron, and roasted fox nuts.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/bwLZb5xc/Makhane-ki-kheer.jpg', width: 1200, height: 800, alt: 'Makhane ki Kheer' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/bwLZb5xc/Makhane-ki-kheer.jpg'],
  }
};

export default function MakhaneKiKheerPage() {
    const title = "Makhane ki Kheer";
    const story = "The nourishing bowl of the Vrat. This creamy fox-nut pudding is a festive essential, offering a luxurious texture and a high-energy boost during spiritual fasts.";
    const ingredientsSummary = ["Fox Nuts", "Full-fat Milk", "Saffron", "Cardamom", "Pistachios"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/bwLZb5xc/Makhane-ki-kheer.jpg"
                hint="fox nut pudding"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 cups Makhana (fox nuts)</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 litre Full-fat milk</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 cup Sugar</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tbsp Ghee</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> Saffron strands</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Crunch", d: "Heat ghee and roast makhana on a low flame until they are crunchy and easily break when pressed. Let them cool down." },
                                { t: "The Grind", d: "Coarsely grind half the roasted makhana and leave the rest whole. This dual texture is the secret to a rich, thick kheer." },
                                { t: "Milk Reduction", d: "Bring milk to a rolling boil. Simmer on medium heat until it reduces by a third, developing a natural sweetness." },
                                { t: "The Infusion", d: "Add makhana, saffron, and cardamom. Cook until the fox nuts are soft and have absorbed the milky richness." },
                                { t: "The Garnish", d: "Add sugar and stir until dissolved. Top with slivered almonds and pistachios. Serve warm for comfort or chilled for dessert." }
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
