
'use client';

import { useState, useMemo } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, RotateCcw, BookOpen, ArrowRight, Zap } from "lucide-react";
import Link from "next/link";
import { blogPosts } from "@/lib/blog-data";
import { Badge } from '@/components/ui/badge';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { cn } from "@/lib/utils";

const categories = [...new Set(blogPosts.map(p => p.category))].sort();
const sortOptions = ["Newest First", "Oldest First", "Title (A-Z)"];

export default function BlogPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [sortOrder, setSortOrder] = useState(sortOptions[0]);

    const resetFilters = () => {
        setSearchTerm('');
        setSelectedCategory('all');
        setSortOrder(sortOptions[0]);
    };

    const filteredAndSortedPosts = useMemo(() => {
        let posts = blogPosts.filter(post => {
            const nameMatch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
            const categoryMatch = selectedCategory === 'all' || post.category === selectedCategory;
            return nameMatch && categoryMatch;
        });

        if (sortOrder === "Newest First") {
            posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        } else if (sortOrder === "Oldest First") {
            posts.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        } else if (sortOrder === "Title (A-Z)") {
            posts.sort((a, b) => a.title.localeCompare(b.title));
        }
        
        return posts;
    }, [searchTerm, selectedCategory, sortOrder]);


    const getCategoryBadgeClass = (category: string) => {
        switch(category) {
            case 'Cultural Deep Dive': return 'bg-sky-500/10 text-sky-400 border-sky-500/20';
            case 'How-To Guide': return 'bg-green-500/10 text-green-400 border-green-500/20';
            case 'Travel Ideas': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
            case 'Lesser-Known Festivals': return 'bg-[#E8A33D]/10 text-[#E8A33D] border-[#E8A33D]/20';
            case 'Food & Recipes': return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
            default: return 'bg-white/10 text-white border-white/20';
        }
    };


    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans selection:bg-[#E8A33D] selection:text-[#0F1428]">
            <Header />
            <div className="container mx-auto px-6 py-12 md:py-24">
                <div className="max-w-4xl mb-20 text-left space-y-6">
                    <div className="flex items-center gap-3">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full">
                            <Zap className="w-3 h-3 text-purple-400 fill-current" />
                            <span className="text-[10px] font-bold uppercase tracking-widest text-purple-400">The Journal</span>
                        </div>
                        <h1 className="font-headline text-4xl md:text-8xl font-bold tracking-tighter leading-[0.95] text-white">Cultural Stories.</h1>
                    </div>
                    <p className="text-xl text-[#9AA1C0] font-medium leading-relaxed max-w-2xl">
                        Deep dives into the culture, narratives, and traditions that define global celebrations.
                    </p>
                </div>
                
                <div className="grid md:grid-cols-[280px_1fr] gap-12 items-start">
                    <aside className="space-y-8 sticky top-28 z-30 bg-[#0F1428]/80 backdrop-blur-md p-6 rounded-2xl border border-white/5">
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">Search stories</label>
                                <div className="relative group">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6E7495] group-focus-within:text-[#E8A33D] transition-colors" />
                                    <Input 
                                        placeholder="Keywords..." 
                                        className="pl-10 bg-[#171D3A] border-white/10 text-white placeholder:text-[#6E7495] h-12 rounded-xl focus:ring-0 focus:border-[#E8A33D]"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                            </div>

                             <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">Category</label>
                                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                                    <SelectTrigger className="bg-[#171D3A] border-white/10 text-white h-12 rounded-xl">
                                        <SelectValue placeholder="All Categories" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-[#171D3A] border-white/10 text-white">
                                        <SelectItem value="all">All Categories</SelectItem>
                                        {categories.map(category => (
                                            <SelectItem key={category} value={category}>{category}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <Button variant="ghost" onClick={resetFilters} className="w-full text-[#6E7495] hover:text-[#E8A33D] text-[10px] font-bold uppercase tracking-widest pt-6 border-t border-white/5">
                                <RotateCcw className="mr-2 h-3.5 w-3.5" /> Reset Filters
                            </Button>
                        </div>
                    </aside>

                    <main className="space-y-6">
                        {filteredAndSortedPosts.length > 0 ? filteredAndSortedPosts.map((post) => (
                            <Link href={`/blog/${post.slug}`} key={post.slug} className="group block">
                                <div className="bg-[#171D3A] border border-white/5 rounded-[32px] p-8 md:p-12 hover:border-white/20 hover:shadow-2xl transition-all duration-500 text-left relative overflow-hidden">
                                    {/* Decorative subtle pulse glow */}
                                    <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/5 blur-[80px] opacity-10" />
                                    
                                    <div className="flex flex-col gap-6 relative z-10">
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                            <Badge variant="outline" className={cn("w-fit text-[9px] font-bold uppercase tracking-widest px-3 py-1", getCategoryBadgeClass(post.category))}>
                                                {post.category}
                                            </Badge>
                                            <p className="text-[10px] font-mono font-bold text-[#6E7495] uppercase tracking-[0.2em]">{post.date}</p>
                                        </div>
                                        <div className="space-y-4">
                                            <h2 className="font-headline text-3xl md:text-5xl font-bold tracking-tight text-white group-hover:text-[#E8A33D] transition-colors leading-tight">
                                                {post.title}
                                            </h2>
                                            <p className="text-lg text-[#9AA1C0] font-medium leading-relaxed line-clamp-3 max-w-4xl">
                                                {post.excerpt}
                                            </p>
                                        </div>
                                        <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                                            <div className="flex items-center gap-3 text-[11px] font-bold text-[#E8A33D] uppercase tracking-[0.2em]">
                                                Read the Story <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                                            </div>
                                            <div className="hidden sm:flex items-center gap-3 text-[9px] font-mono font-bold text-[#6E7495] uppercase tracking-widest">
                                               <BookOpen className="w-3.5 h-3.5" /> Story Registry
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        )) : (
                            <div className="py-32 text-center border-2 border-dashed border-white/10 rounded-[32px] bg-white/[0.02]">
                                <BookOpen className="w-12 h-12 text-[#6E7495] mx-auto mb-4 opacity-40" />
                                <p className="text-[#6E7495] font-display italic text-lg">No matching stories found in the journal.</p>
                            </div>
                        )}
                    </main>
                </div>
            </div>
            <Footer />
        </div>
    );
}
