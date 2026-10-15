'use client';

import { Card, CardContent } from "@/components/ui/card";
import { ShareButtons } from "./ShareButtons";
import React from "react";
import { Header } from "./header";
import { Footer } from "./footer";
import Image from "next/image";
import { Badge } from "./ui/badge";

/**
 * @fileOverview Authoritative Recipe Layout v2.0
 * Implements the "Framed Medley" editorial style for the Utsavs Recipe Library.
 */

export function RecipeCardLayout({ children, recipeName }: { children: React.ReactNode, recipeName: string }) {
    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans">
            <Header />
            <div className="container mx-auto px-6 py-12 md:py-24">
                <div className="max-w-6xl mx-auto space-y-12">
                    {children}
                </div>
            </div>
            <Footer />
        </div>
    );
}

export function RecipeHeader({ 
    title, 
    image, 
    hint, 
    story, 
    ingredientsSummary 
}: { 
    title: string; 
    image: string; 
    hint: string; 
    story: string; 
    ingredientsSummary: string[];
}) {
    return (
        <Card className="bg-[#171D3A] border-white/5 rounded-[40px] overflow-hidden shadow-3xl text-left border-none animate-in fade-in duration-700">
            <div className="flex flex-col lg:flex-row items-stretch">
                <div className="lg:w-[45%] relative min-h-[400px]">
                    <Image 
                        src={image} 
                        fill 
                        className="object-cover" 
                        alt={title}
                        data-ai-hint={hint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171D3A]/20" />
                </div>
                <div className="lg:w-[55%] p-10 md:p-16 flex flex-col justify-center space-y-8">
                    <div className="space-y-4">
                        <div className="flex flex-wrap gap-3">
                            <Badge variant="outline" className="border-[#4FD1C5]/30 text-[#4FD1C5] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Sacred Recipe</Badge>
                            <Badge variant="outline" className="border-[#E8A33D]/30 text-[#E8A33D] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1">Traditional Method</Badge>
                        </div>
                        <h1 className="text-4xl md:text-7xl font-headline font-bold tracking-tighter text-white leading-none">{title}</h1>
                    </div>
                    <div className="space-y-6">
                        <p className="text-lg text-[#9AA1C0] leading-relaxed font-medium italic">"{story}"</p>
                        <div className="pt-6 border-t border-white/5">
                            <p className="text-[9px] font-mono font-bold uppercase tracking-[0.2em] text-[#6E7495] mb-3">Core Profiles</p>
                            <div className="flex flex-wrap gap-2">
                                {ingredientsSummary.map(ing => (
                                    <span key={ing} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold text-white/70 uppercase tracking-widest">{ing}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Card>
    );
}

export function RecipeBody({ children, recipeName }: { children: React.ReactNode, recipeName: string }) {
    return (
        <div className="bg-transparent space-y-12">
            <div className="bg-[#171D3A]/40 border border-white/5 rounded-[40px] p-8 md:p-16">
                {children}
            </div>
            <div className="max-w-4xl mx-auto">
                <ShareButtons title={`${recipeName} Recipe`} />
            </div>
        </div>
    );
}
