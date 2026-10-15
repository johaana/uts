import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Gujiya: The King of Holi Sweets Recipe | Utsavs",
  description: "Master the classic Gujiya. Flaky deep-fried dumplings filled with aromatic khoya and roasted nuts, a festive essential.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/zv9X7ZTt/Gujiya.jpg', width: 1200, height: 800, alt: 'Gujiya' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/zv9X7ZTt/Gujiya.jpg'],
  }
};

export default function GujiyaPage() {
    const title = "Gujiya";
    const story = "The undisputed king of Holi sweets. These crescent-shaped pockets of happiness are filled with slow-cooked khoya, roasted nuts, and the fragrance of cardamom.";
    const ingredientsSummary = ["Khoya (Mawa)", "Semolina", "Wheat Flour", "Assorted Nuts", "Sugar"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/zv9X7ZTt/Gujiya.jpg"
                hint="fried dumplings"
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
                                    <p className="text-[11px] font-bold text-white/40 uppercase">The Crust</p>
                                    <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 cups All-purpose flour</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/4 cup Ghee (Moyan)</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> Chilled water for kneading</li>
                                    </ul>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-[11px] font-bold text-white/40 uppercase">The Filling</p>
                                    <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 200g Fresh Khoya (Mawa)</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 cup Powdered sugar</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/4 cup chopped Almonds & Cashews</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Shell", d: "Mix flour and ghee until it feels crumbly. Add chilled water to form a stiff, firm dough. Cover with a damp cloth and rest for 30 minutes." },
                                { t: "The Stuffing", d: "Roast Khoya on low heat until it turns a light pinkish-brown. Let it cool completely, then mix in sugar, roasted semolina, nuts, and cardamom." },
                                { t: "The Assembly", d: "Roll out small discs. Place a spoonful of filling on one side. Apply water to the edges, fold into a crescent, and seal with pleats or a fork." },
                                { t: "The Fry", d: "Heat ghee in a kadai. Fry the gujiyas on a consistent low flame. They should turn a beautiful golden-brown slowly to ensure a flaky, crisp crust." },
                                { t: "The Finish", d: "Drain on absorbent paper. Allow them to cool before storing. They become crispier as they settle to room temperature." }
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
