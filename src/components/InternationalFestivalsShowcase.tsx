
'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from './ui/card';
import { internationalEvents } from '@/lib/festival-data';
import placeholderImages from '@/app/lib/placeholder-images.json';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"
import { useMediaQuery } from '@/hooks/use-media-query';

function getFestivalImage(festival: any) {
    const slug = festival?.slug || '';
    const registry: Record<string, any> = placeholderImages;
    
    const mapping: Record<string, string> = {
        'harbin-ice-festival': 'mudFestival',
        'chinese-new-year': 'veniceMasks',
        'carnival': 'carnival',
        'st-patricks-day': 'stPatricks',
        'la-tomatina': 'laTomatina',
        'oktoberfest': 'oktoberfest',
        'new-years-day': 'newYearsDay',
        'diwali': 'diwali',
        'holi': 'holi',
        'onam': 'onam',
        'janmashtami': 'janmashtami',
        'ganesh-chaturthi': 'ganeshChaturthi',
        'navratri': 'navratri'
    };
    
    const key = mapping[slug] || 'worldToday';
    return registry[key] || registry.worldToday;
}

function useUniqueFestivals() {
  return useMemo(() => {
    if (!internationalEvents || !Array.isArray(internationalEvents)) return [];
    return Array.from(new Map(
        internationalEvents
            .filter(item => item && item.name)
            .map(item => [item.name.split(' (')[0], item])
    ).values());
  }, []);
}

function DesktopShowcase() {
    const uniqueFestivals = useUniqueFestivals();
    return (
        <Carousel
            opts={{ align: "start", loop: true }}
            plugins={[Autoplay({ delay: 4000, stopOnInteraction: true })]}
            className="w-full"
        >
            <CarouselContent className="-ml-2 md:-ml-4">
                {uniqueFestivals.map((festival) => {
                    const img = getFestivalImage(festival);
                    return (
                        <CarouselItem key={festival.slug || festival.name} className="pl-2 md:pl-4 basis-4/5 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                            <div className="p-1 h-full">
                                 <Link href={festival.link || '#'} className="group">
                                    <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border-white/10 bg-[#171D3A]">
                                    <CardContent className="p-0">
                                        <div className="relative aspect-[4/3] w-full bg-secondary/30">
                                        <Image 
                                            src={img.url} 
                                            alt={festival.name} 
                                            width={img.width || 600}
                                            height={img.height || 400}
                                            className="object-cover h-full w-full"
                                            data-ai-hint={img.hint}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                                        <h3 className="absolute bottom-3 left-3 font-headline text-xl md:text-2xl font-bold text-white drop-shadow-md">
                                            {festival.name}
                                        </h3>
                                        </div>
                                        <div className="p-4">
                                            <p className="text-sm text-[#9AA1C0] line-clamp-3 font-medium">{festival.description}</p>
                                        </div>
                                    </CardContent>
                                    </Card>
                                </Link>
                            </div>
                        </CarouselItem>
                    );
                })}
            </CarouselContent>
            <CarouselPrevious className="hidden lg:flex absolute -left-3 md:-left-6 top-1/2 -translate-y-1/2 z-10" />
            <CarouselNext className="hidden lg:flex absolute -right-3 md:-right-6 top-1/2 -translate-y-1/2 z-10" />
        </Carousel>
    )
}

function MobileShowcase() {
  const uniqueFestivals = useUniqueFestivals();
  
  return (
    <div className="relative">
      <Carousel
         opts={{ loop: true }}
         plugins={[Autoplay({ delay: 5000, stopOnInteraction: true })]}
      >
        <CarouselContent>
          {uniqueFestivals.map((festival, index) => {
            const img = getFestivalImage(festival);
            return (
                <CarouselItem key={index}>
                <Link href={festival.link || '#'} className="group">
                    <Card className="overflow-hidden bg-[#171D3A] border-white/10">
                        <div className="relative w-full aspect-[4/3.2] overflow-hidden">
                            <Image
                                src={img.url}
                                alt={festival.name}
                                width={img.width || 600}
                                height={img.height || 400}
                                className='object-cover h-full w-full transition-transform duration-500 ease-in-out group-hover:scale-105'
                                data-ai-hint={img.hint}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                            <div className="absolute bottom-4 left-4 right-4 text-left">
                                <h3 className="font-headline text-2xl font-bold text-white drop-shadow-md">
                                    {festival.name}
                                </h3>
                                 <p className="text-white/70 text-sm mt-1 line-clamp-2">{festival.description}</p>
                            </div>
                        </div>
                    </Card>
                </Link>
                </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-black/30 text-white border-none hover:bg-black/50 h-8 w-8" />
        <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-black/30 text-white border-none hover:bg-black/50 h-8 w-8" />
      </Carousel>
    </div>
  )
}

export function InternationalFestivalsShowcase() {
  const isDesktop = useMediaQuery("(min-width: 768px)");

  return isDesktop ? <DesktopShowcase /> : <MobileShowcase />;
}
