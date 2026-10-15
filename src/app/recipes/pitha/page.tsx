import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Til Pitha: Sweet Assamese Sesame Rice Cake Recipe | Utsavs",
  description: "A quintessential Bihu delicacy. Learn to make Til Pitha—pan-fried rice cakes filled with roasted black sesame and jaggery.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/PqWh6K4t/pitha.png', width: 1200, height: 800, alt: 'Til Pitha' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/PqWh6K4t/pitha.png'],
  }
};

export default function PithaPage() {
    const title = "Til Pitha";
    const story = "A quintessential Assamese delicacy for Bihu, Til Pitha are pan-fried rice cakes filled with a sweet mixture of roasted black sesame seeds and jaggery.";
    const ingredientsSummary = ["Glutinous Rice Flour", "Black Sesame Seeds", "Jaggery", "Warm Water"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/PqWh6K4t/pitha.png"
                hint="sesame rice cakes"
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
                                    <p className="text-[11px] font-bold text-white/40 uppercase">The Filling</p>
                                    <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Black sesame seeds</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Jaggery, grated</li>
                                    </ul>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-[11px] font-bold text-white/40 uppercase">The Shell</p>
                                    <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 cups Glutinous rice flour</li>
                                        <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> Warm water for kneading</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "Roasted Filling", d: "Dry roast sesame seeds until they start to pop. Coarsely grind them and mix with grated jaggery to create a sweet, textured filling." },
                                { t: "The Pliable Dough", d: "Mix glutinous rice flour with warm water. Knead into a soft, smooth dough that is elastic enough to be rolled thin without cracking." },
                                { t: "The Shaping", d: "Flatten small dough balls into thin discs. Place a spoonful of filling in the center and fold into a semi-circle, sealing edges tightly." },
                                { t: "The Pan Fry", d: "Heat a tawa on low-medium heat. Cook the pithas on both sides without oil until light brown spots appear and the shell is crisp." },
                                { t: "The Serve", d: "Serve warm, ideally with a cup of Assam tea, to fully appreciate the chewy shell and molten sweet interior." }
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
