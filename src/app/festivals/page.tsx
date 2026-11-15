'use client';

import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, BookOpen, Globe, Utensils, Zap, MapPin } from "lucide-react";
import Link from "next/link";
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { cn } from '@/lib/utils';

const hubCategories = [
    {
        title: "World Festivals",
        label: "GLOBAL DISCOVERY",
        desc: "Monitor major cultural impacts and spectacular traditions across verified jurisdictions. Visual library and structured search.",
        icon: Globe,
        link: "/international-festivals",
        color: "text-[#4FD1C5]",
        bg: "bg-[#4FD1C5]/10",
        border: "hover:border-[#4FD1C5]/30",
        featured: true
    },
    {
        title: "Indian Festivals",
        label: "NATIONAL RADAR",
        desc: "Deep-dive into the rich sequence of celebrations across India's states. From Diwali to regional tribal fairs.",
        icon: MapPin,
        link: "/international-festivals?q=India",
        color: "text-[#E8A33D]",
        bg: "bg-[#E8A33D]/10",
        border: "hover:border-[#E8A33D]/30"
    },
    {
        title: "The Journal",
        label: "CULTURAL STORIES",
        desc: "Deep-dives into the 'Why' behind the 'When'. Historical narratives and editorial deep-dives into tradition.",
        icon: BookOpen,
        link: "/blog",
        color: "text-purple-400",
        bg: "bg-purple-400/10",
        border: "hover:border-purple-400/30"
    },
    {
        title: "The Kitchen",
        label: "SACRED RECIPES",
        desc: "High-precision instructions for traditional offerings and authentic festive feasts from around the globe.",
        icon: Utensils,
        link: "/recipes",
        color: "text-green-400",
        bg: "bg-green-400/10",
        border: "hover:border-green-400/30"
    }
];

export default function FestivalsHubPage() {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans selection:bg-[#E8A33D] selection:text-[#0F1428]">
            <Header />
            
            <main className="py-20 md:py-32">
                <div className="container mx-auto px-6">
                    
                    {/* HERO */}
                    <div className="max-w-4xl mx-auto mb-24 text-center space-y-8">
                        <div className="space-y-4 text-center">
                            <div className="flex flex-col items-center gap-3">
                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E8A33D]/10 border border-[#E8A33D]/20 rounded-full">
                                    <Zap className="w-3 h-3 text-[#E8A33D] fill-current" />
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#E8A33D]">The Utsavs Library</span>
                                </div>
                                <h1 className="font-headline text-5xl md:text-8xl font-bold tracking-tighter leading-[0.95] text-center">
                                    Cultural <br /> Intelligence.
                                </h1>
                            </div>
                            <p className="text-xl text-[#9AA1C0] font-medium leading-relaxed max-w-2xl mx-auto">
                                The definitive repository for global cultural events, sacred rituals, and authentic recipes. 
                                <span className="text-white"> Narrative depth for every operational signal.</span>
                            </p>
                        </div>
                    </div>

                    {/* CATEGORY GRID */}
                    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
                        {hubCategories.map((cat) => (
                            <Link href={cat.link} key={cat.title} className={cn("group", cat.featured && "md:col-span-2")}>
                                <Card className={cn(
                                    "h-full bg-[#171D3A] border-white/5 transition-all duration-500 overflow-hidden rounded-[32px] shadow-xl",
                                    cat.border
                                )}>
                                    <CardContent className="p-10 md:p-12 flex flex-col h-full items-start text-left relative">
                                        <div className={cn("absolute -top-12 -right-12 w-48 h-48 blur-[100px] opacity-20", cat.bg)} />
                                        
                                        <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-10 transition-transform group-hover:scale-110 duration-500", cat.bg)}>
                                            <cat.icon className={cn("w-7 h-7", cat.color)} />
                                        </div>
                                        
                                        <div className="space-y-4 flex-1">
                                            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-[#6E7495]">{cat.label}</span>
                                            <h2 className={cn("font-headline font-bold tracking-tight text-white leading-tight", cat.featured ? "text-4xl md:text-6xl" : "text-3xl md:text-5xl")}>
                                                {cat.title}
                                            </h2>
                                            <p className={cn("text-[#9AA1C0] leading-relaxed font-medium", cat.featured ? "text-lg max-w-2xl" : "text-base max-w-sm")}>
                                                {cat.desc}
                                            </p>
                                        </div>
                                        
                                        <div className="pt-12 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#E8A33D]">
                                            Explore Library <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))}
                    </div>
                    
                </div>
            </main>
            
            <Footer />
        </div>
    );
}
