import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Traditional Christmas Cake Recipe: Rich, Moist & Festive | Utsavs",
  description: "Bake the perfect Christmas cake. Packed with orange-soaked dried fruits, crunchy walnuts, and warm winter spices.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/rFWd0JRW/christmas-cake.jpg', width: 1200, height: 800, alt: 'Christmas Cake' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/rFWd0JRW/christmas-cake.jpg'],
  }
};

export default function ChristmasCakePage() {
    const title = "Traditional Christmas Cake";
    const story = "The aromatic countdown to Christmas. A rich, moist, and festive fruit cake packed with orange-soaked dried fruits and warm winter spices, perfect for gifting and sharing.";
    const ingredientsSummary = ["Mixed Fruits", "Orange Juice", "Walnuts", "Cinnamon", "Brown Sugar"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/rFWd0JRW/christmas-cake.jpg"
                hint="fruit cake"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 cups Mixed dried fruits</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Fresh orange juice</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1.5 cups All-purpose flour</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Unsalted butter, softened</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 3 large Eggs</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 cup chopped Walnuts</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Soak", d: "A day before baking, soak the mixed dried fruits in fresh orange juice. This plumpness provides the cake's characteristic moisture." },
                                { t: "Dry Foundation", d: "Sieve flour, baking powder, salt, and spices multiple times. This aerates the flour for a lighter texture in a dense fruit cake." },
                                { t: "Creaming", d: "Beat butter and brown sugar until light and fluffy. Add eggs one at a time, ensuring each is fully incorporated before the next." },
                                { t: "The Fold", d: "Gently fold in the flour mixture followed by the soaked fruits and nuts. Do not overmix; the batter should be thick and heavy." },
                                { t: "The Slow Bake", d: "Bake at a low 160°C for nearly 1.5 to 2 hours. This gentle heat ensures the fruits don't burn while the center sets perfectly." }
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
