import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Malpua: Decadent Syrupy Pancake Recipe | Utsavs",
  description: "Experience the ultimate Holi indulgence. Learn how to make soft, fluffy Malpuas fried in ghee and soaked in aromatic saffron syrup.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/TwLLHn3W/malpua.jpg', width: 1200, height: 800, alt: 'Malpua' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/TwLLHn3W/malpua.jpg'],
  }
};

export default function MalpuaPage() {
    const title = "Malpua";
    const story = "The syrupy pancake of the gods. These soft, fluffy discs are fried in ghee and soaked in saffron syrup, representing the ultimate festive indulgence for Holi.";
    const ingredientsSummary = ["All-purpose Flour", "Semolina", "Full-fat Milk", "Saffron", "Cardamom"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/TwLLHn3W/malpua.jpg"
                hint="sweet pancake"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup All-purpose flour</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/4 cup Semolina (Sooji)</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Whole milk</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Sugar for syrup</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> Ghee for frying</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Batter", d: "Whisk flour, semolina, and fennel seeds with milk. Aim for a thick, lump-free pouring consistency. Let it rest for 1 hour to hydrate." },
                                { t: "Syrup Clarity", d: "Boil sugar with 1/2 cup water and saffron until it reaches a half-string consistency. Keep this syrup warm on the side." },
                                { t: "The Sizzle", d: "Heat ghee in a flat shallow pan. Pour a small ladleful of batter into the center; it should naturally spread into a circular pancake." },
                                { t: "Golden Crisp", d: "Fry on medium-low heat until the edges are lacy and golden brown. Flip and cook until the center is soft but set." },
                                { t: "The Soak", d: "Immediately dip the hot malpua into the warm syrup. Let it soak for 2 minutes, ensuring it is fully glazed but still holds its shape." }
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
