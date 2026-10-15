import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Kaddu Bhaat: Sacred Chhath Puja Meal Recipe | Utsavs",
  description: "Learn how to prepare Kaddu Bhaat, the traditional Nahay Khay meal. A simple, pure, and ritualistic pumpkin curry with steamed rice.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/KYmDZCCg/chath-puja-festival1.webp', width: 1200, height: 800, alt: 'Kaddu Bhaat' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/KYmDZCCg/chath-puja-festival1.webp'],
  }
};

export default function KadduBhaatPage() {
    const title = "Kaddu Bhaat";
    const story = "The sacred first meal of Chhath Puja. This simple, salt-restricted pumpkin curry and steamed rice (Nahay Khay) represents the ultimate ritualistic purity and spiritual discipline of the devotee.";
    const ingredientsSummary = ["Pumpkin", "Arwa Rice", "Pure Ghee", "Cumin", "Rock Salt"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/KYmDZCCg/chath-puja-festival1.webp"
                hint="pumpkin curry"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 500g Pumpkin, peeled & cubed</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Raw Arwa Rice</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tbsp Pure Ghee</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tsp Cumin seeds</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> Rock salt (Sendha Namak)</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "Sacred Cleaning", d: "Begin by thoroughly cleaning the kitchen. For Chhath Puja, the meal is prepared with absolute hygiene and after a holy bath." },
                                { t: "The Tempering", d: "Heat ghee in a pan. Splutter cumin seeds and dry red chilies. No onion or garlic is used in this ritualistic preparation." },
                                { t: "Pumpkin Simmer", d: "Add the pumpkin cubes with turmeric and rock salt. Add minimal water and simmer covered until the pumpkin is completely tender." },
                                { t: "The Bhaat", d: "Cook the raw Arwa rice separately until each grain is soft but distinct. This rice is chosen for its traditional purity." },
                                { t: "The Offering", d: "Mash the pumpkin slightly to create a thick consistency. Serve the hot curry with the rice, offered first to the Sun God." }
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
