import { RecipeBody, RecipeCardLayout, RecipeHeader } from "@/components/RecipeCardLayout";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Narikol Laru: Assamese Sweet Coconut Ball Recipe | Utsavs",
  description: "Savor the sweetness of Bihu. Learn how to make traditional Narikol Laru—snow-white coconut balls made with fresh coconut and sugar.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/MpjzBzff/laru.jpg', width: 1200, height: 800, alt: 'Narikol Laru' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/MpjzBzff/laru.jpg'],
  }
};

export default function LaruPage() {
    const title = "Narikol Laru";
    const story = "The sweetness of Bihu. These snow-white Assamese coconut balls are a testament to seasonal simplicity, where fresh coconut meets sugar in a perfect, chewy sphere.";
    const ingredientsSummary = ["Fresh Coconut", "Granulated Sugar", "Cardamom", "Camphor", "Ghee"];

    return (
        <RecipeCardLayout recipeName={title}>
            <RecipeHeader 
                title={title}
                image="https://i.postimg.cc/MpjzBzff/laru.jpg"
                hint="coconut balls"
                story={story}
                ingredientsSummary={ingredientsSummary}
            />
            <RecipeBody recipeName={title}>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="md:col-span-1 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">Ingredients List</h3>
                            <ul className="space-y-2 text-[#9AA1C0] text-sm font-medium">
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 2 cups Freshly grated coconut</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 cup Sugar or Jaggery</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1/2 tsp Cardamom powder</li>
                                <li className="flex gap-3"><Check className="w-4 h-4 text-[#4FD1C5] shrink-0" /> 1 tsp Ghee</li>
                            </ul>
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8A33D]">The Method</h3>
                        <ol className="space-y-8 list-none p-0">
                            {[
                                { t: "The Blend", d: "Combine grated coconut and sugar in a heavy-bottomed pan. Let it sit for 10 minutes to allow the sugar to start melting into the coconut." },
                                { t: "The Cook", d: "Cook on low heat, stirring continuously. The mixture will first become watery and then gradually start to thicken and become sticky." },
                                { t: "Testing the Bind", d: "Once the mixture leaves the sides and holds its shape when pressed between fingers, it is ready. Do not overcook into a hard mass." },
                                { t: "Flavor Burst", d: "Stir in cardamom powder and turn off the heat. Transfer to a plate to cool slightly until it is warm enough to handle comfortably." },
                                { t: "The Roll", d: "Grease your palms with ghee. Take small portions and roll them into firm, smooth round balls. Let them cool completely to set firm." }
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
