import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Coconut Barfi: Simple & Snowy Festive Sweet Recipe | Utsavs",
  description: "Make delicious, milky Nariyal Barfi at home. A perfect sweet offering for Raksha Bandhan and other celebrations.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/V5QmM9c2/Coconut-Burfi.jpg', width: 1200, height: 800, alt: 'Coconut Barfi' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/V5QmM9c2/Coconut-Burfi.jpg'],
  }
};

export default function CoconutBarfiPage() {
    const title = "Coconut Barfi";
    const story = "A simple, snowy delight. These milky, dense coconut squares (Nariyal Barfi) are the perfect sweet offering for Raksha Bandhan, requiring just a few ingredients but delivering immense joy.";
    const ingredientsSummary = ["Grated Coconut", "Full-fat Milk", "Sugar", "Cardamom", "Pistachios"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/V5QmM9c2/Coconut-Burfi.jpg"
                hint="coconut fudge"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 cups Desiccated coconut</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1.5 cups Full-fat milk</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Sugar</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 tbsp Ghee</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 tsp Cardamom powder</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Merge", d: "In a heavy pan, combine coconut, milk, and sugar. Cook on a medium flame, stirring constantly to prevent scorching at the base." },
                                { t: "The Reduction", d: "As the milk evaporates, the mixture will thicken. Continue stirring until it forms a non-sticky, cohesive mass that leaves the sides." },
                                { t: "Aromatic Finish", d: "Add cardamom powder and ghee. This final addition adds the characteristic glossy finish and a smooth, rich mouthfeel." },
                                { t: "The Set", d: "Transfer immediately to a greased tray. Spread evenly with a flat spatula and press down firmly to ensure a tight, fudge-like structure." },
                                { t: "Slicing", d: "Garnish with slivered nuts. Let it cool for at least an hour before cutting into the traditional diamond or square shapes." }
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
