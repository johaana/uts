
'use client';

import { useState, useMemo } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, RotateCcw, Utensils, Zap, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Badge } from '@/components/ui/badge';
import { cn } from "@/lib/utils";

const allRecipes = [
    { name: "Meethe Chawal (Zarda Pulao)", festival: "Vasant Panchami", region: "North", description: "Fragrant sweet rice with saffron and nuts, celebrating spring's arrival.", link: "/recipes/meethe-chawal" },
    { name: "Khaja", festival: "Rath Yatra", region: "East", description: "Crispy, layered pastry sweetened with sugar syrup, an offering for Lord Jagannath.", link: "/recipes/khaja" },
    { name: "Malpua", festival: "Holi", region: "Nationwide", description: "Soft, syrupy pancakes, a rich and decadent treat for joyous occasions.", link: "/recipes/malpua" },
    { name: "Pinni", festival: "Lohri", region: "North", description: "A nutrient-dense winter sweet from Punjab, made with flour, ghee, and nuts.", link: "/recipes/pinni" },
    { name: "Ghevar", festival: "Teej", region: "North", description: "A disc-shaped, porous sweet from Rajasthan, soaked in sugar syrup.", link: "/recipes/ghevar" },
    { name: "Gajar Ka Halwa", festival: "Diwali", region: "North", description: "A rich carrot pudding made with milk, sugar, and ghee.", link: "/recipes/gajar-ka-halwa" },
    { name: "Puran Poli", festival: "Ganesh Chaturthi", region: "West", description: "Sweet flatbread stuffed with a lentil and jaggery filling.", link: "/recipes/puran-poli" },
    { name: "Ras Malai", festival: "Holi", region: "East", description: "Soft paneer discs soaked in sweetened, thickened milk.", link: "/recipes/ras-malai" },
    { name: "Modak", festival: "Ganesh Chaturthi", region: "West", description: "Steamed sweet dumplings filled with coconut and jaggery.", link: "/recipes/modak" },
    { name: "Thekua", festival: "Chhath Puja", region: "East", description: "A traditional deep-fried cookie made from wheat flour and jaggery.", link: "/recipes/thekua" },
    { name: "Besan Ladoo", festival: "Diwali", region: "Nationwide", description: "Ball-shaped sweets made of flour, fat, and sugar.", link: "/recipes/ladoo" },
    { name: "Gujiya", festival: "Holi", region: "North", description: "Sweet deep-fried dumplings filled with khoya and dried fruits.", link: "/recipes/gujiya" },
    { name: "Thandai", festival: "Holi", region: "North", description: "A cold drink prepared with a mixture of almonds, fennel seeds, and other spices.", link: "/recipes/thandai" },
    { name: "Sheer Khurma", festival: "Eid-al-Fitr", region: "Nationwide", description: "A rich and creamy vermicelli pudding made for Eid.", link: "/recipes/sheer-khurma" },
    { name: "Biryani", festival: "Eid-al-Fitr", region: "Nationwide", description: "Aromatic rice dish with meat or vegetables.", link: "/recipes/biryani" },
    { name: "Christmas Cake", festival: "Christmas", region: "Nationwide", description: "A traditional rich fruit cake, perfect for Christmas celebrations.", link: "/recipes/christmas-cake" },
    { name: "Rum Cake", festival: "Christmas", region: "Nationwide", description: "A rich, dense cake packed with rum-soaked dried fruits and spices.", link: "/recipes/rum-cake" },
    { name: "Kerala Roast Chicken", festival: "Christmas", region: "South", description: "A succulent roast chicken with a twist of Keralan spices.", link: "/recipes/kerala-roast-chicken" },
    { name: "Karah Prasad", festival: "Guru Nanak Jayanti", region: "Nationwide", description: "A sacred whole wheat flour pudding served at Gurdwaras.", link: "/recipes/karah-prasad" },
    { name: "Kaju Katli", festival: "Diwali", region: "Nationwide", description: "Melt-in-the-mouth cashew and milk fudge.", link: "/recipes/kaju-katli" },
    { name: "Coconut Barfi", festival: "Raksha Bandhan", region: "Nationwide", description: "Simple and delicious fudge made from coconut, milk, and sugar.", link: "/recipes/coconut-barfi" },
    { name: "Haleem", festival: "Eid-al-Fitr", region: "Nationwide", description: "A rich and savory stew of meat, lentils, and pounded wheat.", link: "/recipes/haleem" },
    { name: "Langarwali Dal", festival: "Guru Nanak Jayanti", region: "Nationwide", description: "A simple, wholesome lentil curry served in Gurdwaras.", link: "/recipes/langar-dal" },
    { name: "Avial", festival: "Onam", region: "South", description: "A mixed vegetable stew in a coconut and yogurt gravy.", link: "/recipes/avial" },
    { name: "Payasam", festival: "Onam", region: "South", description: "A traditional South Indian pudding made with milk, sugar, and rice or vermicelli.", link: "/recipes/payasam" },
    { name: "Shrikhand", festival: "Gudi Padwa", region: "West", description: "Creamy strained yogurt dessert flavored with saffron and cardamom.", link: "/recipes/shrikhand" },
    { name: "Kothimbir Vadi", festival: "Gudi Padwa", region: "West", description: "Crispy, spiced cilantro fritters, a Maharashtrian favorite.", link: "/recipes/kothimbir-vadi" },
    { name: "Pitha", festival: "Bihu", region: "Northeast", description: "Assamese rice cakes with a sweet sesame and jaggery filling.", link: "/recipes/pitha" },
    { name: "Laru", festival: "Bihu", region: "Northeast", description: "Traditional Assamese sweet coconut balls.", link: "/recipes/laru" },
    { name: "Masor Tenga", festival: "Bihu", region: "Northeast", description: "A light and tangy Assamese fish curry.", link: "/recipes/fish-curry" },
    { name: "Khechudi", festival: "Rath Yatra", region: "East", description: "Simple rice and lentil dish, part of Jagannath's Mahaprasad.", link: "/recipes/khechudi" },
    { name: "Dalma", festival: "Rath Yatra", region: "East", description: "Nutritious lentil and vegetable stew from Odisha.", link: "/recipes/dalma" },
    { name: "Poda Pitha", festival: "Rath Yatra", region: "East", description: "Slow-cooked, baked rice cake, a favorite of Lord Jagannath.", link: "/recipes/poda-pitha" },
    { name: "Aloo Gobi", festival: "Guru Nanak Jayanti", region: "North", description: "A classic North Indian dish of potatoes and cauliflower.", link: "/recipes/aloo-gobi" },
    { name: "Sakkarai Pongal", festival: "Pongal", region: "South", description: "A sweet rice and lentil pudding offered to the gods.", link: "/recipes/sakkarai-pongal" },
    { name: "Sambar", festival: "Onam", region: "South", description: "A tangy and flavorful lentil-based vegetable stew.", link: "/recipes/sambar" },
    { name: "Medu Vada", festival: "Pongal", region: "South", description: "Crispy, savory donut-shaped fritters served with sambar.", link: "/recipes/medu-vada" },
    { name: "Ven Pongal", festival: "Pongal", region: "South", description: "A savory and comforting rice and lentil dish.", link: "/recipes/ven-pongal" },
    { name: "Tilgul", festival: "Makar Sankranti", region: "West", description: "Ladoos made from sesame seeds and jaggery.", link: "/recipes/tilgul" },
    { name: "Khichdi", festival: "Makar Sankranti", region: "Nationwide", description: "A comforting one-pot dish of rice and lentils.", link: "/recipes/khichdi" },
    { name: "Sabudana Khichdi", festival: "Maha Shivaratri", region: "Nationwide", description: "A popular fasting dish made from tapioca pearls, potatoes, and peanuts.", link: "/recipes/sabudana-khichdi" },
    { name: "Kuttu ki Puri", festival: "Maha Shivaratri", region: "North", description: "A gluten-free, deep-fried bread made from buckwheat flour for fasting.", link: "/recipes/kuttu-ki-puri" },
    { name: "Makhane ki Kheer", festival: "Maha Shivaratri", region: "Nationwide", description: "A creamy pudding made from fox nuts, perfect for festive fasting.", link: "/recipes/makhane-ki-kheer" },
    { name: "Meethe Chawal", festival: "Vasant Panchami", region: "North", description: "A fragrant and sweet rice dish, often yellow in color.", link: "/recipes/meethe-chawal" },
    { name: "Khaja", festival: "Rath Yatra", region: "East", description: "Crispy, layered pastry sweetened with sugar syrup.", link: "/recipes/khaja" },
    { name: "Malpua", festival: "Holi", region: "Nationwide", description: "Soft, syrupy pancakes, a rich and decadent treat.", link: "/recipes/malpua" },
    { name: "Pinni", festival: "Lohri", region: "North", description: "A nutrient-dense winter sweet from Punjab.", link: "/recipes/pinni" },
    { name: "Ghevar", festival: "Teej", region: "North", description: "A disc-shaped, porous sweet from Rajasthan.", link: "/recipes/ghevar" },
].sort((a, b) => a.name.localeCompare(b.name));

const festivals = [...new Set(allRecipes.map(r => r.festival))].sort();
const sortOptions = ["Name (A-Z)", "Name (Z-A)"];

export default function RecipesPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedFestival, setSelectedFestival] = useState('all');
    const [sortOrder, setSortOrder] = useState(sortOptions[0]);

    const resetFilters = () => {
        setSearchTerm('');
        setSelectedFestival('all');
        setSortOrder(sortOptions[0]);
    };

    const filteredAndSortedRecipes = useMemo(() => {
        let recipes = allRecipes.filter(recipe => {
            const nameMatch = recipe.name.toLowerCase().includes(searchTerm.toLowerCase());
            const festivalMatch = selectedFestival === 'all' || recipe.festival === selectedFestival;
            return nameMatch && festivalMatch;
        });

        if (sortOrder === "Name (A-Z)") {
            recipes.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sortOrder === "Name (Z-A)") {
            recipes.sort((a, b) => b.name.localeCompare(a.name));
        }
        
        return recipes;
    }, [searchTerm, selectedFestival, sortOrder]);

    return (
        <div className="bg-[#0F1428] text-[#F4F1E8] min-h-screen font-sans selection:bg-[#E8A33D] selection:text-[#0F1428]">
            <Header />
            <div className="container mx-auto px-6 py-12 md:py-24">
                <div className="text-left mb-16 space-y-6 max-w-4xl">
                    <div className="flex items-center gap-3">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full">
                            <Zap className="w-3 h-3 text-green-400 fill-current" />
                            <span className="text-[10px] font-bold uppercase tracking-widest text-green-400">The Kitchen</span>
                        </div>
                        <h1 className="font-headline text-4xl md:text-8xl font-bold tracking-tighter leading-[0.95] text-white">Sacred Flavors.</h1>
                    </div>
                    <p className="text-xl text-[#9AA1C0] font-medium leading-relaxed max-w-2xl">
                        Savor the authentic tastes of global traditions. High-precision instructions for sacred offerings and festive feasts.
                    </p>
                </div>

                <div className="grid md:grid-cols-[280px_1fr] gap-12 items-start">
                    <aside className="space-y-8 sticky top-28 z-30 bg-[#0F1428]/80 backdrop-blur-md p-6 rounded-2xl border border-white/5">
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">Search library</label>
                                <div className="relative group">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6E7495] group-focus-within:text-[#E8A33D] transition-colors" />
                                    <Input 
                                        placeholder="Recipe name..." 
                                        className="pl-10 bg-[#171D3A] border-white/10 text-white placeholder:text-[#6E7495] h-12 rounded-xl focus:ring-0 focus:border-[#E8A33D]"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                            </div>

                             <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-[#6E7495]">Festival</label>
                                <Select value={selectedFestival} onValueChange={setSelectedFestival}>
                                    <SelectTrigger className="bg-[#171D3A] border-white/10 text-white h-12 rounded-xl">
                                        <SelectValue placeholder="All Festivals" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-[#171D3A] border-white/10 text-white">
                                        <SelectItem value="all">All Festivals</SelectItem>
                                        {festivals.map(festival => (
                                            <SelectItem key={festival} value={festival}>{festival}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <Button variant="ghost" onClick={resetFilters} className="w-full text-[#6E7495] hover:text-[#E8A33D] text-[10px] font-bold uppercase tracking-widest pt-6 border-t border-white/5">
                                <RotateCcw className="mr-2 h-3.5 w-3.5" /> Reset Filters
                            </Button>
                        </div>
                    </aside>

                    <main className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {filteredAndSortedRecipes.length > 0 ? filteredAndSortedRecipes.map((recipe) => (
                            <Link href={recipe.link} key={recipe.name} className="group">
                                <Card className="h-full bg-[#171D3A] border-white/5 hover:border-[#E8A33D]/30 transition-all duration-500 rounded-[32px] overflow-hidden shadow-xl text-left border-none relative">
                                    <div className="absolute -top-12 -right-12 w-24 h-24 bg-[#E8A33D]/10 blur-[60px] opacity-20" />
                                    <CardHeader className="p-8 pb-4 relative z-10">
                                        <div className="flex items-center gap-2 mb-4">
                                            <Badge variant="outline" className="bg-[#E8A33D]/10 text-[#E8A33D] border-[#E8A33D]/20 text-[9px] font-bold uppercase tracking-widest px-3 py-1">
                                                {recipe.festival}
                                            </Badge>
                                        </div>
                                        <CardTitle className="font-headline text-3xl font-bold text-white group-hover:text-[#E8A33D] transition-colors leading-tight tracking-tight">
                                            {recipe.name}
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-8 pt-0 relative z-10 flex flex-col justify-between h-fit">
                                        <p className="text-sm text-[#9AA1C0] font-medium leading-relaxed mb-10 line-clamp-2">{recipe.description}</p>
                                        <div className="flex items-center gap-3 text-[11px] font-bold text-[#E8A33D] uppercase tracking-[0.2em]">
                                            Explore Guide <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        )) : (
                            <div className="col-span-full py-32 text-center border-2 border-dashed border-white/10 rounded-[32px] bg-white/[0.02]">
                                <Utensils className="w-12 h-12 text-[#6E7495] mx-auto mb-4 opacity-40" />
                                <p className="text-[#6E7495] font-display italic text-lg">No recipes found in the library index.</p>
                            </div>
                        )}
                    </main>
                </div>
            </div>
            <Footer />
        </div>
    );
}
