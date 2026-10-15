import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Ghevar: Intricate Rajasthani Honeycomb Sweet Recipe | Utsavs",
  description: "Master the art of making Ghevar. A unique, disc-shaped sweet with a spectacular lattice structure, soaked in aromatic sugar syrup.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/Zn69JZ3b/ghevar.jpg', width: 1200, height: 800, alt: 'Ghevar' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/Zn69JZ3b/ghevar.jpg'],
  }
};

export default function GhevarPage() {
    const title = "Ghevar";
    const story = "The honeycomb of the desert. This intricate, porous Rajasthani sweet is a marvel of traditional technique, created by dropping a thin batter into sizzling ghee to form a spectacular lattice structure.";
    const ingredientsSummary = ["Flour", "Chilled Ghee", "Sugar Syrup", "Cardamom", "Rabri"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/Zn69JZ3b/ghevar.jpg"
                hint="rajasthani sweet"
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
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/4 cup Ghee, melted</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 4 cups Chilled water</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> Ghee for deep frying</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> Rabri for topping (optional)</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Emulsion", d: "Whisk melted ghee with ice cubes until it becomes solid and creamy. Add flour and chilled water gradually to make a very thin, smooth batter." },
                                { t: "The Pour", d: "Heat ghee in a deep cylindrical pan until very hot. Pour a thin stream of batter from a height into the center. It will sizzle and form a ring." },
                                { t: "The Lattice", d: "Wait for the froth to settle, then repeat the pour 4-5 times. This creates the characteristic porous, honeycomb-like structure of the Ghevar." },
                                { t: "Syrup Soak", d: "Once crisp and golden, drain the Ghevar. Dip it into one-string sugar syrup for a minute, ensuring it is evenly coated but not soggy." },
                                { t: "The Finish", d: "Garnish with cardamom powder and nuts. For an extra indulgent treat, top with a thick layer of creamy Rabri." }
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
