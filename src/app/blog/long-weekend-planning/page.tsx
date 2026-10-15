import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, BookOpen } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ShareButtons } from "@/components/ShareButtons";
import type { Metadata } from 'next';
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Long Weekends: The Ultimate Planning Cheatsheet | Utsavs",
  description: "Maximize your travel potential! This evergreen guide explores how to strategically plan leaves around global festivals and public holidays.",
  openGraph: {
    images: [{ url: 'https://i.postimg.cc/VLQf0kKF/long-weekend-1.jpg', width: 1200, height: 800, alt: 'Long Weekend Travel' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.postimg.cc/VLQf0kKF/long-weekend-1.jpg'],
  }
};

const post = {
    title: "The Long Weekend Cheatsheet: Turn 8 Days Off Into 35 Days of Travel",
    image: "https://i.postimg.cc/VLQf0kKF/long-weekend-1.jpg",
    excerpt: "Unlock your travel potential! This guide details how to leverage festival-based long weekends to maximize your vacation time and immerse yourself in cultural journeys."
}

export default function LongWeekendsBlogPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <main className="container mx-auto px-6 py-12 md:py-24">
                <div className="max-w-6xl mx-auto space-y-12">
                    <div className="mb-8">
                        <Link href="/blog">
                            <Button variant="ghost" className="text-[#9AA1C0] hover:text-white uppercase font-bold text-[10px] tracking-widest p-0">
                                <ArrowLeft className="mr-2 h-3 w-3" /> Back to Journal
                            </Button>
                        </Link>
                    </div>

                    <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none animate-in fade-in duration-700">
                        <div className="flex flex-col lg:flex-row items-stretch">
                            <div className="lg:w-[45%] relative min-h-[400px]">
                                <Image 
                                    src={post.image} 
                                    fill 
                                    className="object-cover" 
                                    alt="Travel Planning"
                                    data-ai-hint="scenic view trip"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                            </div>
                            <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-10">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Travel Ideas</Badge>
                                        <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Planning Guide</Badge>
                                    </div>
                                    <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter text-white leading-none">{post.title}</h1>
                                    <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium">
                                        {post.excerpt}
                                    </p>
                                </div>
                                <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <BookOpen className="w-4 h-4 text-[#E8A33D]" />
                                        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#6E7495]">Written by Team Utsavs</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <div className="max-w-4xl mx-auto space-y-12">
                        <article className="prose prose-invert max-w-none text-[#9AA1C0] text-lg leading-relaxed font-medium">
                            <p className="text-2xl font-serif italic text-white/90 border-l-4 border-[#E8A33D] pl-8 py-2">
                                Savvy travelers don't just book trips; they book intelligence. By strategically planning around global calendars, you can transform a few days off into a long-form cultural escape.
                            </p>
                            <p>This is your ultimate long weekend planner, designed to help you maximize your vacation time and immerse yourself in the cultural heartbeat of the world. By identifying "bridge days"—those quiet gaps between a public holiday and a weekend—you can unlock extended windows of exploration.</p>

                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">Strategic Monthly Segments</h3>
                            
                            <h4 className="text-white font-bold text-xl mt-8 mb-4">The Early Year Segments</h4>
                            <p>Typically centered around Republic Day or Lunar New Year, these 3-day windows are perfect for high-immersion city breaks or witnessing grand seasonal parades.</p>

                            <h4 className="text-white font-bold text-xl mt-8 mb-4">The Festive Peak</h4>
                            <p>Periods around Diwali or Easter often create 4 to 5-day stretches. These are maximum-impact windows where you can witness primary cultural events while minimizing the use of personal leave days.</p>

                            <div className="not-prose my-16 bg-white/5 border border-white/10 rounded-[32px] p-10 text-center space-y-6">
                                <h3 className="font-headline text-2xl font-bold text-white">Ready to automate your planning?</h3>
                                <p className="text-[#9AA1C0] max-w-lg mx-auto font-medium">Use our Trip Impact Checker to find every long weekend and bridge opportunity for your specific destination.</p>
                                <Link href="/date-intelligence">
                                    <Button className="bg-[#E8A33D] text-[#0F1428] font-bold px-10 h-12 rounded-full uppercase text-xs tracking-widest shadow-xl active:scale-95 transition-all">Launch Explorer →</Button>
                                </Link>
                            </div>

                            <h3 className="font-headline text-3xl font-bold text-white mt-12 mb-6">The Golden Rules of Long Weekend Travel</h3>
                            <ul>
                                <li><strong>Verify the Bridge:</strong> A holiday on a Tuesday means taking Monday off creates a 4-day block.</li>
                                <li><strong>Check Jurisdiction:</strong> Regional holidays only trigger closures in specific states—use this to find quieter spots or join the main event.</li>
                                <li><strong>Book the Insight:</strong> High-precision dates are the foundation of a successful itinerary. Always check for government-declared vs. astronomical estimates.</li>
                            </ul>
                        </article>

                        <div className="pt-12 border-t border-white/5">
                            <ShareButtons title={post.title} />
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
