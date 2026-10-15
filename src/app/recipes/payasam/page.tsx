import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Semiya Payasam: Creamy South Indian Vermicelli Pudding Recipe | Utsavs",
  description: "Experience the celebratory bowl of South India. Learn to make creamy Semiya Payasam with slow-simmered milk, ghee-roasted nuts, and golden raisins.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/59n9d7My/payasam.jpg', width: 1200, height: 800, alt: 'Semiya Payasam' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/59n9d7My/payasam.jpg'],
  }
};

export default function PayasamPage() {
    const title = "Semiya Payasam";
    const story = "The celebratory bowl of South India. This creamy vermicelli pudding is a culinary embrace, blending slow-simmered milk with ghee-roasted nuts and golden raisins.";
    const ingredientsSummary = ["Fine Vermicelli", "Full-fat Milk", "Sugar", "Pure Ghee", "Fried Cashews"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/59n9d7My/payasam.jpg"
                hint="vermicelli pudding"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Semiya (vermicelli)</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 litre Full-fat milk</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 3/4 cup Sugar</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 tbsp Ghee</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 10-12 Fried cashews</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Nut Roast", d: "Heat ghee and fry cashews and raisins until golden and plump. Remove and set aside; this ghee-nut base provides the festive aroma." },
                                { t: "The Vermicelli", d: "In the same ghee, roast the vermicelli on low heat until it turns a deep, uniform golden brown. Do not rush this; it defines the flavor profile." },
                                { t: "Milk Reduction", d: "Add milk slowly to the roasted vermicelli. Bring to a rolling boil, then simmer until the vermicelli is soft and the milk thickens." },
                                { t: "The Sweetening", d: "Add sugar and cardamom powder. Stir until the sugar dissolves and the payasam reaches a luscious, creamy consistency." },
                                { t: "The Garnish", d: "Finish with the fried cashews and raisins. Serve warm for the ultimate comfort or chilled for a refreshing festive treat." }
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
