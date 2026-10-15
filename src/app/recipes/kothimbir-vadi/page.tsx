import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Kothimbir Vadi: Crispy Maharashtrian Cilantro Fritter Recipe | Utsavs",
  description: "Learn how to make the aromatic Kothimbir Vadi. Savory cilantro fritters balancing fresh coriander with chickpea flour for the perfect crunch.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/1XtQ3SZt/kothimbir-wadi1.webp', width: 1200, height: 800, alt: 'Kothimbir Vadi' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/1XtQ3SZt/kothimbir-wadi1.webp'],
  }
};

export default function KothimbirVadiPage() {
    const title = "Kothimbir Vadi";
    const story = "The aromatic pride of Maharashtra. These savory cilantro fritters balance the freshness of coriander with the nuttiness of chickpea flour, delivering a perfect crunch.";
    const ingredientsSummary = ["Fresh Coriander", "Gram Flour", "Sesame Seeds", "Green Chilies", "Asafoetida"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/1XtQ3SZt/kothimbir-wadi1.webp"
                hint="coriander fritters"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 cups chopped Coriander</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Besan (gram flour)</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/4 cup Rice flour</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tbsp Ginger-chili paste</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tsp Sesame seeds</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Mix", d: "Combine coriander, flours, and spices. Add water sparingly to form a thick, sticky batter that holds its shape." },
                                { t: "The Steam", d: "Spread the batter on a greased plate and steam for 15-20 minutes until a knife comes out clean." },
                                { t: "The Set", d: "Allow the steamed block to cool completely. This is critical for clean, sharp edges when slicing into squares." },
                                { t: "The Fry", d: "Deep or shallow fry the squares in hot oil until the exterior turns deep golden and becomes exceptionally crisp." },
                                { t: "The Serve", d: "Garnish with toasted sesame seeds and serve hot with garlic chutney or a cup of masala chai." }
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
