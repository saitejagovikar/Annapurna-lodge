import React, { useState, useEffect } from 'react';
import { ChevronRight, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const images = [
        "/images/Screenshot 2026-02-06 at 11.00.10 AM.png",
        "/images/Screenshot 2026-02-06 at 11.00.35 AM.png",
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
        }, 5000);
        return () => clearInterval(timer);
    }, [images.length]);

    return (
        <section id="home" className="relative h-screen w-full overflow-hidden bg-slate-900">
            {/* Background Image Slider (Vertical Transition) */}
            <div className="absolute inset-0 w-full h-full">
                {images.map((img, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 w-full h-full bg-cover bg-center transition-all duration-2000 ease-in-out transform ${index === currentIndex
                            ? 'opacity-100 scale-105 blur-none'
                            : 'opacity-0 scale-100 blur-xl'
                            }`}
                        style={{
                            backgroundImage: `url("${img}")`,
                            zIndex: index === currentIndex ? 1 : 0
                        }}
                    >
                        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
                    </div>
                ))}
            </div>

            {/* Content Distributed "Up and Down" to reveal background */}
            <div className="relative z-10 h-full w-full flex flex-col justify-end pb-32 pt-24 px-4 text-center">
                {/* Text Section */}
                <div className="animate-in fade-in zoom-in duration-1000 delay-300 mb-10">
                    <div className="inline-flex items-center gap-2 bg-red-600/90 backdrop-blur-sm text-white px-4 py-1.5 rounded-full text-sm font-bold mb-6 mx-auto uppercase tracking-widest shadow-lg shadow-red-900/20">
                        <MapPin size={14} className="animate-pulse" />
                        In Heart of the City
                    </div>
                    <h1 className="text-5xl md:text-8xl font-extrabold text-white mb-6 leading-none tracking-tight font-jakarta">
                        Budget Stay in{' '}
                        <span className="relative inline-block px-4 py-0 transform -rotate-1 md:rotate-0 md:px-0 overflow-hidden md:inline">
                            <motion.span
                                className="absolute inset-0 z-0 md:hidden"
                                animate={{
                                    x: ['-100%', '0%', '100%', '100%', '-100%', '-100%', '0%', '100%'],
                                    backgroundColor: ['#FFFFFF', '#FFFFFF', '#FFFFFF', '#FFFFFF', '#000000', '#000000', '#000000', '#000000']
                                }}
                                transition={{
                                    duration: 8,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                    times: [0, 0.2, 0.4, 0.5, 0.5, 0.7, 0.9, 1]
                                }}
                            />
                            <span className="relative z-10 text-red-600">
                                Huzurabad
                            </span>
                        </span>
                    </h1>
                    <p className="text-xl md:text-3xl text-gray-200 max-w-2xl mx-auto font-jakarta font-semibold tracking-wide">
                        Comfort • Peace • Easy Access
                    </p>
                </div>

                {/* Buttons Section */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500">
                    <a
                        href="#rooms"
                        className="flex items-center justify-center bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/20 transition-all"
                    >
                        Explore Rooms
                    </a>
                    <a
                        href="#contact"
                        className="flex items-center justify-center bg-red-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-red-700 transition-all shadow-xl hover:shadow-red-900/40"
                    >
                        <MapPin className="mr-2 h-5 w-5" />
                        Location
                    </a>
                </div>
            </div>

            {/* Scroll Hint */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce text-white/50">
                <span className="text-[10px] uppercase tracking-widest mb-2">Scroll</span>
                <div className="w-0.5 h-8 bg-gradient-to-b from-red-600 to-transparent rounded-full" />
            </div>
        </section>
    );
};

export default Hero;
