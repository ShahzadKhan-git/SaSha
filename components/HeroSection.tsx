"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <div ref={containerRef} className="relative h-screen w-full overflow-hidden">
            {/* Background Image with Zoom Effect */}
            <motion.div
                className="absolute inset-0 z-0"
                initial={{ scale: 1 }}
                animate={{ scale: 1.15 }}
                transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "mirror" }}
            >
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('/photos/hero.png')" }}
                />
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/60" />
            </motion.div>

            {/* Hero Content */}
            <motion.div
                style={{ y, opacity }}
                className="relative z-10 flex h-full flex-col items-center justify-center text-center px-4"
            >
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                    className="font-serif text-4xl md:text-7xl lg:text-9xl text-white mb-6 tracking-tight"
                >
                    Sasha ❤️
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, ease: "easeOut", delay: 1.5 }}
                    className="font-sans text-lg md:text-2xl text-sasha-blush/90 max-w-xs md:max-w-2xl font-light tracking-wide"
                >
                    The most beautiful chapter of my life.
                </motion.p>
            </motion.div>

            {/* Scroll indicator overlay at bottom */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 animate-bounce"
            >
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
                </svg>
            </motion.div>
        </div>
    );
}
