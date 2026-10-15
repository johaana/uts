import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Kerala Roast Chicken: Fragrant Christmas Centerpiece Recipe | Utsavs",
  description: "Make the perfect Keralan Christmas Roast Chicken. Infused with coconut oil, curry leaves, and a robust blend of local spices.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/JnR8SJ6j/Kerala-chicken-roast.jpg', width: 1200, height: 800, alt: 'Kerala Roast Chicken' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/JnR8SJ6j/Kerala-chicken-roast.jpg'],
  }
};

export default function KeralaRoastChickenPage() {
    const title = "Kerala Roast Chicken";
    const story = "A succulent centerpiece for a Keralan Christmas. This roast chicken is infused with a robust blend of local spices, coconut oil, and curry leaves, delivering a unique regional depth to the holiday table.";
    const ingredientsSummary = ["Whole Chicken", "Curry Leaves", "Coconut Oil", "Kashmiri Chili", "Black Pepper"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/JnR8SJ6j/Kerala-chicken-roast.jpg"
                hint="kerala roast chicken"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 Whole chicken (1.5kg)</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 cup Thick yogurt</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 tbsp Coconut oil</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 sprigs Curry leaves</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 tbsp Ginger-garlic paste</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Scoring", d: "Make deep gashes on the chicken. This allows the heavy Keralan marinade to penetrate deep into the meat for maximum flavor." },
                                { t: "Spice Rub", d: "Mix yogurt with black pepper, chili, turmeric, and garam masala. Rub this onto the chicken and let it marinate for at least 6 hours." },
                                { t: "Bed of Aromatics", d: "Place the chicken in a roasting pan on a bed of sliced onions and curry leaves. Drizzle generously with virgin coconut oil." },
                                { t: "The Oven", d: "Roast at 180°C. Baste every 20 minutes with the pan juices and coconut oil to ensure a crispy, spice-laden skin." },
                                { t: "The Rest", d: "Allow the chicken to rest for 15 minutes before carving. This redistributes the juices, ensuring every slice is tender and aromatic." }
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
