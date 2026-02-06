"use client";

import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState, useRef } from "react";

interface FlowersForUProps {
    onClose: () => void;
}

export default function FlowersForU({ onClose }: FlowersForUProps) {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const containerRef = useRef<HTMLDivElement>(null);

    // Parallax Effect Logic (kept subtle)
    const handleMouseMove = (e: React.MouseEvent) => {
        if (typeof window === 'undefined') return;
        const { clientX, clientY } = e;
        const moveX = (clientX - window.innerWidth / 2) / 60; // Reduced sensitivity
        const moveY = (clientY - window.innerHeight / 2) / 60;
        setMousePosition({ x: moveX, y: moveY });
    };

    const textLines = [
        "From first text to forever.",
        "Distance never weakened us.",
        "You are my calm in chaos.",
        "My heart chose you."
    ];

    return (
        <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1 } }}
            onMouseMove={handleMouseMove}
            ref={containerRef}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden cursor-none-custom"
        >
            {/* HER0 BACKGROUND - Full Screen Roses */}
            <div className="absolute inset-0 z-0">
                <motion.div
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1.25 }}
                    transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "mirror" }} // Slow cinematic zoom
                    className="relative w-full h-full"
                >
                    <Image
                        src="/photos/flowers_bg.png"
                        alt="Roses Background"
                        fill
                        className="object-cover"
                        priority
                    />
                </motion.div>

                {/* Visual Enhancements - NOT hiding the flowers */}
                {/* 1. Vignette for edges only */}
                <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_50%,rgba(0,0,0,0.6)_100%)]" />

                {/* 2. Bottom Gradient for quote readability */}
                <div className="absolute bottom-0 left-0 right-0 h-[50%] bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                {/* 3. Subtle Bloom Overlay (increases vibrancy) */}
                <div className="absolute inset-0 bg-rose-500/10 mix-blend-overlay" />

                {/* 4. Film Grain (Very faint) */}
                <div className="absolute inset-0 opacity-[0.05] pointer-events-none mix-blend-overlay">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
                </div>
            </div>

            {/* Falling Petals */}
            <div className="absolute inset-0 pointer-events-none z-10">
                {Array.from({ length: 12 }).map((_, i) => (
                    <FallingPetal key={i} index={i} />
                ))}
            </div>

            {/* Close Button */}
            <button
                onClick={onClose}
                className="absolute top-8 right-8 z-50 group flex items-center gap-2 drop-shadow-md"
            >
                <span className="text-white/80 text-xs font-serif tracking-[0.2em] uppercase group-hover:text-white transition-colors shadow-black/50 text-shadow-sm">Close</span>
                <div className="p-2 rounded-full border border-white/30 bg-black/20 backdrop-blur-sm group-hover:border-white/60 transition-all">
                    <X size={18} className="text-white group-hover:rotate-90 transition-transform duration-500" />
                </div>
            </button>

            {/* MAIN CONTENT */}
            <div className="relative z-20 w-full h-full flex flex-col items-center justify-center pointer-events-none">

                <div className="text-center px-6 flex flex-col items-center gap-10 md:gap-14">

                    {/* Header */}
                    <div className="relative overflow-hidden mb-2">
                        <motion.h1
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.2, ease: "easeOut" }}
                            className="text-5xl md:text-8xl font-serif text-white tracking-tight leading-none drop-shadow-[0_4px_10px_rgba(0,0,0,0.6)]"
                        >
                            Flowers For You
                        </motion.h1>
                        <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ delay: 1, duration: 1.5, ease: "easeOut" }}
                            className="w-24 h-[2px] bg-rose-400/80 mx-auto mt-6 shadow-[0_0_10px_rgba(255,100,120,0.8)]"
                        />
                    </div>

                    {/* Sequential Lines - Floating Effect */}
                    <div className="flex flex-col gap-5 md:gap-8 justify-center">
                        {textLines.map((line, index) => (
                            <motion.p
                                key={index}
                                initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
                                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                transition={{
                                    delay: 1.5 + (index * 0.7),
                                    duration: 1.0,
                                    ease: "easeOut"
                                }}
                                className="text-xl md:text-3xl font-serif text-white font-medium tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
                            >
                                {line}
                            </motion.p>
                        ))}
                    </div>

                    {/* Bottom Quote Block */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 5.0, duration: 2 }}
                        className="mt-12 md:mt-24 max-w-lg mx-auto relative"
                    >
                        <div className="space-y-2 text-center text-rose-50/90 text-shadow-sm">
                            <p className="font-serif text-base md:text-lg italic tracking-wider leading-relaxed drop-shadow-md">
                                "Every petal whispers your name."
                            </p>
                            <p className="font-serif text-base md:text-lg italic tracking-wider leading-relaxed drop-shadow-md">
                                If distance had a scent… it would still smell like us.
                            </p>
                        </div>

                        {/* Soft Glow Underline Animation */}
                        <motion.div
                            initial={{ width: 0, opacity: 0 }}
                            whileInView={{ width: "60%", opacity: 0.8 }}
                            transition={{ delay: 6.0, duration: 2 }}
                            className="h-[1px] bg-gradient-to-r from-transparent via-rose-400 to-transparent mx-auto mt-6"
                        />
                    </motion.div>

                </div>
            </div>
        </motion.section>
    );
}

// Minimal Falling Petal Component
function FallingPetal({ index }: { index: number }) {
    const delay = Math.random() * 10;
    const duration = 15 + Math.random() * 10;
    const size = 10 + Math.random() * 20;

    return (
        <motion.div
            initial={{
                y: -100,
                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                rotate: 0,
                opacity: 0
            }}
            animate={{
                y: typeof window !== 'undefined' ? window.innerHeight + 100 : 1000,
                x: `calc(${Math.random() * 100 - 50}px)`,
                rotate: 360,
                opacity: [0, 0.4, 0]
            }}
            transition={{
                duration: duration,
                delay: delay,
                repeat: Infinity,
                ease: "linear"
            }}
            style={{ width: size, height: size }}
            className="absolute rounded-full pointer-events-none"
        >
            {/* Simple shape representing a petal using masking or SVG if preferred, here using a styled div for optimization */}
            <div className="w-full h-full bg-rose-800/20 rounded-tl-none rounded-br-none rounded-tr-full rounded-bl-full transform rotate-45 blur-[1px]" />
        </motion.div>
    );
}
