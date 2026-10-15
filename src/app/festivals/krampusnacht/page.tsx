import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { ShareButtons } from "@/components/ShareButtons";
import { RelatedContent, RelatedItem } from "@/components/RelatedContent";
import { KrampusnachtPageContent } from "./KrampusnachtPageContent";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Krampusnacht: The Night of the Christmas Demon | Utsavs",
  description: "Experience the dark side of Christmas in the Alps. Learn about the legend of Krampus, the terrifying Krampus Runs, and ancient pagan traditions.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/5yrkPw0H/Krampusnacht.avif', width: 1200, height: 800, alt: 'Krampusnacht' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/5yrkPw0H/Krampusnacht.avif'],
  }
};

const relatedContent: RelatedItem[] = [
    {
        slug: "extreme-festivals-of-the-world",
        title: "Gods, Guts, and Glory: The World's Most Extreme Festivals",
        image: "https://i.postimg.cc/Hx8kz3vf/theemithi.jpg",
        type: "Blog",
        link: "/blog/extreme-festivals-of-the-world",
        hint: "fire walking"
    },
    {
        slug: "halloween",
        title: "Halloween",
        image: "https://i.postimg.cc/T2pSDM6G/halloween.jpg",
        type: "Festival",
        link: "/festivals/halloween",
        hint: "jack-o-lantern"
    },
    {
        slug: "st-patricks-day",
        title: "St. Patrick's Day",
        image: "https://i.postimg.cc/1XTmKpWH/St-Patrick-s-Day-Ireland-Global.avif",
        type: "Festival",
        link: "/festivals/st-patricks-day",
        hint: "irish parade"
    }
];

export default function KrampusnachtPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <section className="relative h-[50vh] flex items-center justify-center bg-gray-800/10">
                <div className="absolute inset-0 z-0 opacity-20">
                    <Image src="https://i.postimg.cc/5yrkPw0H/Krampusnacht.avif" alt="Krampusnacht" fill style={{ objectFit: 'cover' }} data-ai-hint="krampus" />
                </div>
                <div className="relative text-center text-primary-foreground z-10 p-4">
                    <h1 className="font-headline text-4xl md:text-5xl lg:text-7xl font-bold text-gray-100 drop-shadow-lg uppercase tracking-tighter">Krampusnacht</h1>
                    <p className="text-lg md:text-xl lg:text-2xl mt-4 text-gray-300 drop-shadow-md font-medium italic">The Night of the Christmas Demon</p>
                </div>
            </section>
            
            <div className="container mx-auto px-6 py-12 -mt-24 relative z-20">
                <Card className="bg-[#171D3A] border-white/10 p-8 md:p-16 rounded-[40px] text-left shadow-2xl">
                    <CardContent className="p-0 space-y-12">
                         <KrampusnachtPageContent />
                         <div className="pt-12 border-t border-white/5">
                            <ShareButtons title="Krampusnacht: The Night of the Christmas Demon" />
                            <RelatedContent items={relatedContent} />
                         </div>
                    </CardContent>
                </Card>
            </div>
            <Footer />
        </div>
    );
}
