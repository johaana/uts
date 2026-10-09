
'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import placeholderImages from '@/app/lib/placeholder-images.json';

const months = [
    { name: "January", img: placeholderImages.makarSankranti },
    { name: "February", img: placeholderImages.veniceMasks },
    { name: "March", img: placeholderImages.holi },
    { name: "April", img: placeholderImages.cherryBlossoms },
    { name: "May", img: placeholderImages.buddha },
    { name: "June", img: placeholderImages.rathYatra },
    { name: "July", img: placeholderImages.mudFestival },
    { name: "August", img: placeholderImages.onam },
    { name: "September", img: placeholderImages.navratri },
    { name: "October", img: placeholderImages.diwali },
    { name: "November", img: placeholderImages.lanterns },
    { name: "December", img: placeholderImages.sikhWarriors },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
    },
  },
};

export default function CalendarPage() {
    return (
        <div className="bg-background text-foreground min-h-screen">
            <div className="container mx-auto px-4 py-12 md:py-20">
                <div className="text-center mb-12 md:mb-16">
                    <h1 className="font-headline text-4xl md:text-6xl font-bold text-primary">A Year of Celebration</h1>
                    <p className="mt-4 text-lg text-foreground/80 max-w-3xl mx-auto">
                        Your monthly guide to the world's most vibrant festivals.
                    </p>
                </div>
                
                <motion.div 
                    className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {months.map((month) => (
                        <motion.div key={month.name} variants={itemVariants}>
                            <Link href={`/calendar/${month.name.toLowerCase()}`} passHref>
                                <motion.div
                                    className="block relative aspect-[4/5] rounded-lg overflow-hidden group shadow-lg"
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ type: 'spring', stiffness: 300 }}
                                >
                                    <motion.div 
                                        className="absolute inset-0 bg-cover bg-center"
                                        style={{ backgroundImage: `url(${month.img.url})` }}
                                        data-ai-hint={month.img.hint}
                                        variants={{
                                            initial: { scale: 1 },
                                            hover: { scale: 1.1 }
                                        }}
                                        transition={{ duration: 0.5, ease: 'easeInOut' }}
                                    ></motion.div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent transition-colors duration-300"></div>
                                    <motion.div 
                                        className="absolute inset-0 flex items-end p-4"
                                        variants={{
                                            initial: { y: 0 },
                                            hover: { y: -10 }
                                        }}
                                    >
                                        <h2 className="font-headline text-2xl md:text-3xl font-bold text-white text-left drop-shadow-2xl w-full">
                                            {month.name}
                                        </h2>
                                    </motion.div>
                                </motion.div>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
