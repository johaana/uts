import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Gajar Ka Halwa: Decadent North Indian Carrot Pudding Recipe | Utsavs",
  description: "Learn to make the perfect winter queen of desserts. A rich carrot pudding with reduced milk, pure ghee, and roasted nuts.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/FHNTRfLR/gajar-halwa.jpg', width: 1200, height: 800, alt: 'Gajar Ka Halwa' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/FHNTRfLR/gajar-halwa.jpg'],
  }
};

export default function GajarKaHalwaPage() {
    const title = "Gajar Ka Halwa";
    const story = "The winter queen of North Indian desserts. This slow-cooked carrot pudding transforms humble winter carrots into a decadent, crimson-hued treat using reduced milk, pure ghee, and the crunch of roasted nuts.";
    const ingredientsSummary = ["Winter Carrots", "Full-fat Milk", "Khoya", "Pure Ghee", "Cardamom"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/FHNTRfLR/gajar-halwa.jpg"
                hint="carrot pudding"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 kg Red winter carrots, grated</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 litre Full-fat milk</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 cup Pure Ghee</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 cup Khoya (crumbled)</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 3/4 cup Sugar</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Reduction", d: "Combine grated carrots and milk in a heavy-bottomed pot. Bring to a boil, then simmer on medium heat. This step takes patience—allow the milk to fully evaporate." },
                                { t: "The Sauté", d: "Once the milk has vanished and the carrots are soft, add the ghee. Sauté for 10-15 minutes until the carrots deepen in color and develop a glossy sheen." },
                                { t: "Sweetening", d: "Add sugar and stir. The sugar will melt and release moisture. Continue to cook, stirring frequently, until the halwa thickens again." },
                                { t: "Richness", d: "Add crumbled khoya (mawa) and cardamom powder. Stir for 5 minutes as the khoya melts into the carrots, creating a luxurious, grainy texture." },
                                { t: "The Finish", d: "Turn off the heat. Garnish with a generous handful of fried almonds, cashews, and pistachios. Serve warm for the ultimate comfort experience." }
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
