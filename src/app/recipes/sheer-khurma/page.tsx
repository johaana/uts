import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Sheer Khurma: Luxurious Eid Vermicelli Pudding Recipe | Utsavs",
  description: "Mark the end of Ramadan with Sheer Khurma. A rich symphony of slow-simmered milk, dates, and golden-fried nuts.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/Hk9V3k2k/sheer-kurma.jpg', width: 1200, height: 800, alt: 'Sheer Khurma' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/Hk9V3k2k/sheer-kurma.jpg'],
  }
};

export default function SheerKhurmaPage() {
    const title = "Sheer Khurma";
    const story = "The soul of Eid-al-Fitr. This luxurious vermicelli pudding marks the end of Ramadan, offering a rich symphony of dates, slow-simmered milk, and golden-fried nuts.";
    const ingredientsSummary = ["Vermicelli", "Full-fat Milk", "Dates", "Saffron", "Pistachios"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/Hk9V3k2k/sheer-kurma.jpg"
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
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 litre Full-fat milk</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 cup fine Vermicelli</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/4 cup Pitted chopped dates</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 tbsp Ghee</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 tsp Cardamom powder</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "Golden Nuts", d: "Heat ghee in a heavy pan. Fry slivered almonds, pistachios, and cashews until golden and crisp. Remove and set aside for garnishing." },
                                { t: "The Roast", d: "In the same ghee, add the vermicelli. Roast on low heat until it turns a deep, uniform golden brown. Aroma development is critical here." },
                                { t: "Milk Reduction", d: "Pour in the full-fat milk. Bring to a boil, then simmer on low heat, stirring occasionally to prevent sticking and ensure a creamy reduction." },
                                { t: "The Sweetening", d: "Add chopped dates and sugar. The dates add a natural depth and chewiness to the pudding. Stir until the sugar is fully dissolved." },
                                { t: "Final Infusion", d: "Add cardamom powder and most of the roasted nuts. Simmer until the pudding thickens to a luscious consistency. Serve warm or chilled." }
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
