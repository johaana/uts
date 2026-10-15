import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Masala Khichdi: The Ultimate Indian Comfort Meal Recipe | Utsavs",
  description: "Learn to make the perfect one-pot Masala Khichdi. Wholesome rice and lentils elevated by a vibrant ginger-ghee tempering.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/HkgrQybN/khichadi.webp', width: 1200, height: 800, alt: 'Masala Khichdi' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/HkgrQybN/khichadi.webp'],
  }
};

export default function KhichdiPage() {
    const title = "Masala Khichdi";
    const story = "The ultimate Indian comfort meal. This wholesome one-pot dish of rice and lentils is elevated by a vibrant tempering of cumin and ginger, celebrating simplicity and health.";
    const ingredientsSummary = ["Rice", "Moong Dal", "Pure Ghee", "Mixed Veggies", "Cumin"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/HkgrQybN/khichadi.webp"
                hint="rice and lentils"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Rice</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Moong dal</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 tbsp Pure Ghee</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tsp Cumin seeds</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 tsp Turmeric powder</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Wash", d: "Combine rice and dal. Wash thoroughly and soak for 30 minutes. This ensures even cooking and a creamy texture." },
                                { t: "The Tadka", d: "Heat ghee in a pressure cooker. Add cumin and a pinch of hing. Add onions and sauté until translucent and sweet." },
                                { t: "The Base", d: "Add tomatoes, ginger paste, and turmeric. Cook until the tomatoes are soft. Add chopped carrots or peas for a nutritious boost." },
                                { t: "The Simmer", d: "Add the soaked rice and dal. Sauté for a minute, then add 4 cups of water. Pressure cook for 3-4 whistles." },
                                { t: "The Finish", d: "Allow the steam to release naturally. Mash gently for a porridge-like consistency. Top with a final spoonful of ghee and serve hot." }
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
