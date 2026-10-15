import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Kuttu ki Puri: Gluten-Free Fasting Bread Recipe | Utsavs",
  description: "The spiritual bread of festive fasting. Learn how to make crispy, puffed Kuttu puris using buckwheat flour and boiled potatoes.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/RV76Chq0/kuttu-ki-puri.jpg', width: 1200, height: 800, alt: 'Kuttu ki Puri' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/RV76Chq0/kuttu-ki-puri.jpg'],
  }
};

export default function KuttuKiPuriPage() {
    const title = "Kuttu ki Puri";
    const story = "The spiritual bread of fasting. Made from buckwheat flour, these crispy, puffed puris are a staple of Hindu Vrat rituals, offering a gluten-free and energy-dense meal.";
    const ingredientsSummary = ["Buckwheat Flour", "Boiled Potatoes", "Rock Salt", "Ghee", "Black Pepper"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/RV76Chq0/kuttu-ki-puri.jpg"
                hint="buckwheat bread"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Kuttu ka atta</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 medium Boiled potatoes</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tsp Sendha Namak</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 tsp Black pepper</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> Ghee for frying</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Binding", d: "Mash boiled potatoes until completely smooth. Combine with buckwheat flour and rock salt. The potato moisture binds the flour." },
                                { t: "The Dough", d: "Knead into a firm, pliable dough. Do not add water unless absolutely necessary; Kuttu dough becomes sticky very quickly." },
                                { t: "The Shaping", d: "Grease your palms with ghee. Roll out small, slightly thick discs. Avoid using excess dry flour to prevent burning in the hot oil." },
                                { t: "The Puff", d: "Slide into smoking hot ghee. Press gently with a ladle until it puffs up like a balloon. Flip and cook until both sides are crisp." },
                                { t: "The Serve", d: "Drain on paper and serve immediately with dahi aloo or plain yogurt for a cooling contrast." }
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
