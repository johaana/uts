import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Karah Prasad: The Sacred Sikh Offering Recipe | Utsavs",
  description: "Learn to make Karah Prasad, the rich wheat flour halwa served in Gurdwaras. A symbol of equality and devotion with a traditional 1:1:1 ratio.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/zXgfBv19/karah-prasad.jpg', width: 1200, height: 800, alt: 'Karah Prasad' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/zXgfBv19/karah-prasad.jpg'],
  }
};

export default function KarahPrasadPage() {
    const title = "Karah Prasad";
    const story = "A symbol of equality and devotion. This warm, rich whole wheat halwa is prepared with continuous chanting in Gurdwaras, using a precise 1:1:1 ratio of ghee, flour, and sugar to signify the oneness of humanity.";
    const ingredientsSummary = ["Whole Wheat Flour", "Pure Ghee", "Sugar", "Water"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/zXgfBv19/karah-prasad.jpg"
                hint="wheat pudding"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Whole wheat flour (Atta)</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Pure Ghee</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Sugar</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 3 cups Water</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Syrup", d: "Dissolve sugar in water and bring it to a boil. Keep this syrup warm on a low flame while you prepare the flour base." },
                                { t: "The Roast", d: "Heat ghee in a heavy kadai. Add the wheat flour and roast on a consistent low flame. This requires constant, patient stirring." },
                                { t: "Aroma and Color", d: "The flour must turn a deep, dark golden-brown and release a heavy, nutty aroma. If it stays light, the prasad will taste raw." },
                                { t: "Incorporation", d: "Carefully pour the hot syrup into the roasted flour. Stir vigorously to prevent any lumps from forming as the mixture thickens." },
                                { t: "The Finish", d: "Continue cooking until the halwa leaves the sides of the pan and the ghee starts to separate. Serve warm with humility." }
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
