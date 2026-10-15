import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Khechudi: Fragrant Odia Rice & Lentil Offering Recipe | Utsavs",
  description: "Learn to make authentic Khechudi, the golden rice and roasted moong dal staple of Puri's Jagannath Temple Mahaprasad.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/wvFzzvZZ/khechudi.jpg', width: 1200, height: 800, alt: 'Khechudi' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/wvFzzvZZ/khechudi.jpg'],
  }
};

export default function KhechudiPage() {
    const title = "Khechudi";
    const story = "The aromatic staple of Puri. This simple, one-pot mix of rice and roasted moong dal is the soul of Lord Jagannath's daily offerings, defined by its golden hue and pure ghee fragrance.";
    const ingredientsSummary = ["Moong Dal", "Rice", "Pure Ghee", "Ginger", "Bay Leaf"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/wvFzzvZZ/khechudi.jpg"
                hint="rice lentils"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Rice, washed</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Moong dal</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 3 tbsp Pure Ghee</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tsp Cumin seeds</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 inch Ginger, grated</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Dry Roast", d: "Roast the moong dal on a low flame until it turns a light reddish-brown and emits a strong nutty fragrance. This is essential for the authentic taste." },
                                { t: "The Tempering", d: "Heat ghee in a pot. Splutter cumin seeds, bay leaf, and dry red chilies. Add grated ginger and sauté for a few seconds." },
                                { t: "Fusion", d: "Add the washed rice and roasted dal to the ghee. Sauté for 2-3 minutes; this ensures every grain is coated with ghee for a perfect non-sticky texture." },
                                { t: "The Cook", d: "Add turmeric, salt, and 4 cups of hot water. Bring to a boil, then simmer on low heat with a tight lid until the water is fully absorbed." },
                                { t: "The Finish", d: "Turn off the heat and let it sit undisturbed for 5 minutes. Fluff with a fork and serve with a final dollop of ghee on top." }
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
