import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Ras Malai: Royal Bengali Milk Sweet Recipe | Utsavs",
  description: "Make the perfect Ras Malai at home. Learn to prepare spongy cheese discs soaked in fragrant, saffron-infused reduced milk.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/d1pWt42P/Rasmalai.webp', width: 1200, height: 800, alt: 'Ras Malai' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/d1pWt42P/Rasmalai.webp'],
  }
};

export default function RasMalaiPage() {
    const title = "Ras Malai";
    const story = "A royal Bengali dessert, Ras Malai consists of soft, spongy cheese discs soaked in a fragrant, saffron-infused milk syrup. A true delicacy for festivals like Holi and Diwali.";
    const ingredientsSummary = ["Chenna (Fresh Cheese)", "Full-fat Milk", "Sugar", "Saffron", "Pistachios"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/d1pWt42P/Rasmalai.webp"
                hint="milk sweet"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <p className="text-[11px] font-bold text-white/40 uppercase">The Chenna</p>
                                    <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 litre Full-fat milk</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 tbsp Lemon juice</li>
                                    </ul>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-[11px] font-bold text-white/40 uppercase">The Rabri</p>
                                    <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 litre Full-fat milk</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 cup Sugar</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> Saffron and Cardamom</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Curdle", d: "Boil milk and curdle with lemon juice. Strain through a muslin cloth and squeeze out all excess whey. This fresh cheese (chenna) must be perfectly moist." },
                                { t: "The Knead", d: "Knead the chenna for 10 minutes until it becomes buttery smooth. Form small, flat discs. Smooth edges are key to preventing the discs from breaking." },
                                { t: "The Poach", d: "Boil the discs in a thin sugar syrup until they double in size. This creates the signature spongy texture of the Ras Malai." },
                                { t: "The Reduction", d: "Simmer the other litre of milk with saffron and cardamom until it reduces by half. This is the rich, aromatic 'Rabri' base." },
                                { t: "The Infusion", d: "Squeeze syrup from the discs and transfer to the warm Rabri. Let them soak for 5 hours. Serve chilled, garnished with slivered pistachios." }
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
