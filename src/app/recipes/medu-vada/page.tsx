import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Medu Vada: Crispy Savory South Indian Fritter Recipe | Utsavs",
  description: "Learn the secrets to perfectly crispy and fluffy Medu Vadas. A savory Pongal favorite served with sambar and chutney.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/BZRLnyb4/Medu-Vada.jpg', width: 1200, height: 800, alt: 'Medu Vada' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/BZRLnyb4/Medu-Vada.jpg'],
  }
};

export default function MeduVadaPage() {
    const title = "Medu Vada";
    const story = "A popular South Indian fritter, Medu Vada is a crispy, fluffy, and savory donut-shaped snack, often served as part of the Pongal feast with sambar and chutney.";
    const ingredientsSummary = ["Urad Dal", "Green Chilies", "Ginger", "Curry Leaves", "Black Peppercorns"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/BZRLnyb4/Medu-Vada.jpg"
                hint="savory fritter"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Urad dal (split black gram)</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2-3 Green chilies, finely chopped</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 inch Ginger, finely chopped</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 sprig Curry leaves, chopped</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/4 tsp Black peppercorns, crushed</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> Oil for deep frying</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Soak", d: "Wash and soak the urad dal for at least 3-4 hours. Proper soaking is crucial for a light and airy interior." },
                                { t: "The Grinding", d: "Drain water completely. Grind to a smooth, fluffy batter, adding only 1-2 tbsp of water at a time. The batter must be thick and hold its shape." },
                                { t: "Aeration", d: "Transfer to a bowl and beat the batter with your hand for 5 minutes. This incorporates air, making the vadas exceptionally light and crispy." },
                                { t: "The Shaping", d: "Add chilies, ginger, and curry leaves. Wet your palms, take a portion of batter, flatten it, and make a hole in the center with your thumb." },
                                { t: "The Fry", d: "Gently slide into hot oil. Fry on medium heat until golden brown and crisp. Serve hot with sambar and coconut chutney." }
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
