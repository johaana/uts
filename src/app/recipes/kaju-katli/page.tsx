import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Kaju Katli: Premium Cashew Fudge Recipe | Utsavs",
  description: "Learn how to make the perfect, melt-in-the-mouth Kaju Katli at home. A classic Diwali sweet using the traditional method.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/3ND3dSzg/Kaju-Katli.webp', width: 1200, height: 800, alt: 'Kaju Katli' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/3ND3dSzg/Kaju-Katli.webp'],
  }
};

export default function KajuKatliPage() {
    const title = "Kaju Katli";
    const story = "The royalty of Indian fudge. These elegant, melt-in-the-mouth diamond-shaped treats are made from premium cashews, defining the spirit of celebration and gifting.";
    const ingredientsSummary = ["Premium Cashews", "Refined Sugar", "Water", "Ghee", "Silver Vark"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/3ND3dSzg/Kaju-Katli.webp"
                hint="cashew fudge"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Whole raw cashews</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 cup Sugar</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/4 cup Water</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tbsp Ghee</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> Edible silver vark (optional)</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "Cashew Flour", d: "Grind the cashews into a very fine powder. Pulse the grinder in short bursts (2-3 seconds) to prevent the nuts from releasing oil and becoming a paste. Sieve the powder." },
                                { t: "Sugar Syrup", d: "Dissolve sugar in water in a wide pan. Simmer until the syrup reaches a half-string consistency. Do not overcook into a thick syrup." },
                                { t: "Combining", d: "Add the cashew powder to the syrup on very low heat. Stir continuously to avoid lumps until the mixture forms a soft, non-sticky mass that leaves the pan." },
                                { t: "Setting", d: "Transfer the warm dough to a greased parchment paper. Knead it gently for a minute to make it smooth, then roll it out to a 1/4 inch thickness while still warm." },
                                { t: "The Finish", d: "Gently apply the silver vark if using. Let it set at room temperature for 15-20 minutes, then cut into the traditional diamond shapes using a sharp blade." }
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
