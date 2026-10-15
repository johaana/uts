import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Khaja: Crispy Layered Odia Pastry Recipe | Utsavs",
  description: "Master the art of making Khaja, the architectural layered pastry from Puri. A traditional offering for Lord Jagannath celebrated for its unique crunch.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/nLw9k3pJ/khaja1.webp', width: 1200, height: 800, alt: 'Khaja' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/nLw9k3pJ/khaja1.webp'],
  }
};

export default function KhajaPage() {
    const title = "Khaja";
    const story = "Odisha's architectural pastry. This layered, crisp delicacy is a centerpiece of the Jagannath Temple's Chappan Bhog, celebrated for its unique structural crunch and delicate sweetness.";
    const ingredientsSummary = ["All-purpose Flour", "Pure Ghee", "Sugar Syrup", "Cardamom"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/nLw9k3pJ/khaja1.webp"
                hint="layered pastry"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 cups All-purpose flour</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/4 cup Ghee (Moyan)</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 cups Sugar</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> Ghee for deep frying</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Dough", d: "Rub ghee into the flour until it feels like sand. Add water to make a firm dough. Rest it for 30 minutes to allow the gluten to relax." },
                                { t: "The Layering", d: "Roll out multiple paper-thin discs. Stack them with a brush of ghee and a dust of flour between each layer to create the 'strata'." },
                                { t: "Log and Slice", d: "Roll the stack into a tight log. Slice into 1-inch pieces and gently flatten each slice to expose the internal layers." },
                                { t: "The Slow Fry", d: "Fry in medium-hot ghee. The layers will unfurl like a book's pages as they crisp up into a beautiful golden lattice." },
                                { t: "Syrup Dip", d: "Immediately immerse the hot khaja into warm sugar syrup for 30 seconds. This ensures a crisp shell with a sweet, hollow center." }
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
