import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Shrikhand: Creamy Saffron Yogurt Dessert Recipe | Utsavs",
  description: "Learn to make authentic Shrikhand. A lush, creamy dessert from Western India made from strained yogurt and flavored with saffron.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/BbQqPD2J/shrikhand.webp', width: 1200, height: 800, alt: 'Shrikhand' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/BbQqPD2J/shrikhand.webp'],
  }
};

export default function ShrikhandPage() {
    const title = "Shrikhand";
    const story = "A creamy and delicious dessert from Western India, Shrikhand is made from strained yogurt (hung curd) and flavored with saffron, cardamom, and nuts. It's a Gudi Padwa favorite.";
    const ingredientsSummary = ["Plain Yogurt", "Powdered Sugar", "Saffron milk", "Cardamom", "Pistachios"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/BbQqPD2J/shrikhand.webp"
                hint="yogurt dessert"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 4 cups Plain full-fat yogurt</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 3/4 cup Powdered sugar</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> Saffron soaked in warm milk</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 tsp Cardamom powder</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> Slivers of Pistachios & Almonds</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "Hung Curd", d: "Hang yogurt in a muslin cloth for 5-6 hours or overnight. This removes all whey, leaving you with a thick, dense 'chakka'." },
                                { t: "The Base", d: "Transfer the chakka to a bowl. Add powdered sugar. Whisk vigorously until the mixture is completely smooth and glossy." },
                                { t: "Infusion", d: "Add the saffron-infused milk and cardamom powder. The saffron adds a regal golden hue and a complex floral aroma." },
                                { t: "The Garnish", d: "Gently fold in the slivered nuts. Chill in the refrigerator for at least 2 hours to allow the flavors to meld and the texture to set." },
                                { t: "The Serve", d: "Serve chilled as the perfect cooling accompaniment to hot, puffed puris or as a standalone festive dessert." }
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
