import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Masor Tenga: Tangy Assamese Fish Curry Recipe | Utsavs",
  description: "Taste the refreshing signature dish of Assam. A light, tangy fish curry prepared with tomatoes and lemon, perfect for Bihu.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/6QJtLFCj/masor-tenga.webp', width: 1200, height: 800, alt: 'Masor Tenga' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/6QJtLFCj/masor-tenga.webp'],
  }
};

export default function FishCurryPage() {
    const title = "Assamese Fish Curry";
    const story = "A refreshing, tangy signature of Assam (Masor Tenga). This light curry celebrates fresh river fish cooked with tomatoes and lemon, offering a bright acidity that defines the Bihu table.";
    const ingredientsSummary = ["River Fish", "Tomatoes", "Mustard Oil", "Panch Phoron", "Lemon Juice"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/6QJtLFCj/masor-tenga.webp"
                hint="fish curry"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 500g Fresh water fish (Rohu/Katla)</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 large Tomatoes, pureed</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tbsp Mustard oil</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tsp Panch Phoron</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 Green chilies, slit</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Sear", d: "Marinate fish with turmeric and salt. Lightly fry in hot mustard oil until golden. This seals the juices and prevents the fish from breaking." },
                                { t: "The Base", d: "In the same oil, splutter panch phoron and green chilies. Add tomato puree and cook until the oil starts to separate at the edges." },
                                { t: "Tangy Infusion", d: "Add turmeric and salt. Pour in warm water to create a light gravy. Bring to a rolling boil; this is the 'Tenga' (tangy) base." },
                                { t: "The Poach", d: "Gently slide the fried fish into the boiling gravy. Simmer on low heat for 5-7 minutes until the fish absorbs the tart flavors." },
                                { t: "Final Brightness", d: "Turn off heat and add a generous squeeze of fresh lemon juice or elephant apple (ou tenga) extract. Garnish with coriander." }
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
