"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import FloatingHearts from "./FloatingHearts";
import { Gift, Heart, Mail, Music } from "lucide-react";

interface ProposalSectionProps {
    onShowLetter: () => void;
    onShowFlowers: () => void;
    onShowRequests: () => void;
    onShowProposal: () => void;
}

type ProposalState = "question" | "accepted";

export default function ProposalSection({ onShowLetter, onShowFlowers, onShowRequests, onShowProposal }: ProposalSectionProps) {
    const [viewState, setViewState] = useState<ProposalState>("question");
    const [noBtnState, setNoBtnState] = useState({ x: 0, y: 0, attempts: 0 });

    const handleNoHover = () => {
        const newAttempts = noBtnState.attempts + 1;
        const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
        const rangeX = isMobile ? 80 : 200;
        const rangeY = isMobile ? 60 : 150;

        let moveX, moveY;
        do {
            moveX = (Math.random() - 0.5) * (rangeX * 2);
            moveY = (Math.random() - 0.5) * (rangeY * 2);
        } while (Math.abs(moveX - noBtnState.x) < 30 && Math.abs(moveY - noBtnState.y) < 20);

        setNoBtnState({ x: moveX, y: moveY, attempts: newAttempts });
    };

    const handleYes = () => {
        setViewState("accepted");
        triggerPremiumConfetti();
    };

    const getNoButtonText = () => {
        if (noBtnState.attempts >= 3) return "Think again 😉";
        return "No 😶";
    };

    const triggerPremiumConfetti = () => {
        const duration = 5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 20, spread: 360, ticks: 120, zIndex: 0, shapes: ['heart'] as any };

        const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

        const interval: any = setInterval(function () {
            const timeLeft = animationEnd - Date.now();
            if (timeLeft <= 0) return clearInterval(interval);

            const particleCount = 20 * (timeLeft / duration);

            // Soft floating hearts
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.1, 0.9), y: Math.random() - 0.2 },
                gravity: 0.6,
                scalar: 2,
                colors: ['#ff4d6d', '#ffb3c1', '#ffffff']
            });

            // Subtle slow rain
            confetti({
                ...defaults,
                particleCount: particleCount * 0.5,
                origin: { x: randomInRange(0.1, 0.9), y: Math.random() - 0.2 },
                gravity: 0.4,
                scalar: 1,
                colors: ['#ffccd5']
            });
        }, 400);
    };

    const menuItems = [
        { icon: Heart, title: "Proposal For U", color: "text-red-400", onClick: onShowProposal },
        { icon: Gift, title: "Flowers for U", color: "text-pink-400", onClick: onShowFlowers },
        { icon: Mail, title: "A Letter for U", color: "text-purple-400", onClick: onShowLetter },
        { icon: Music, title: "Some of My Requests", color: "text-blue-400", onClick: onShowRequests },
    ];

    return (
        <section className={`min-h-screen py-20 flex flex-col items-center justify-center relative overflow-hidden transition-all duration-[2000ms] ease-in-out ${viewState !== "question" ? "bg-black" : "bg-sasha-black"}`}>

            {/* Cinematic Background Layer */}
            <div className="absolute inset-0 pointer-events-none transition-opacity duration-1000">
                <AnimatePresence>
                    {viewState === "accepted" ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1.5 }}
                            className="w-full h-full"
                        >
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,77,109,0.2)_0%,transparent_70%)]" />
                            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
                            <FloatingHearts />
                        </motion.div>
                    ) : (
                        /* Question State Background */
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-[600px] h-[600px] bg-sasha-pink/10 rounded-full blur-[150px] opacity-20" />
                        </div>
                    )}
                </AnimatePresence>
            </div>

            <AnimatePresence mode="wait">
                {viewState === "question" ? (
                    <motion.div
                        key="question"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)", transition: { duration: 0.8 } }}
                        className="flex flex-col items-center z-10 w-full px-4"
                    >
                        <h2 className="text-5xl md:text-8xl font-serif text-center mb-20 text-white tracking-tight">
                            Will you be my <span className="text-sasha-pink relative inline-block">
                                Valentine?
                                <motion.span
                                    className="absolute -bottom-2 left-0 w-full h-1 bg-sasha-pink/50 rounded-full"
                                    animate={{ opacity: [0.3, 0.8, 0.3], scaleX: [0.95, 1.05, 0.95] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                />
                            </span>
                        </h2>

                        <div className="flex flex-col md:flex-row gap-8 items-center justify-center w-full max-w-lg relative">
                            {/* Yes Button */}
                            <motion.button
                                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(255,77,109,0.5)" }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleYes}
                                className="px-12 py-5 w-full md:w-auto rounded-full bg-gradient-to-r from-sasha-pink to-[#ff4d6d] text-white font-serif text-2xl md:text-3xl shadow-[0_0_25px_rgba(255,77,109,0.3)] transition-all z-20"
                            >
                                Yes, I Will ❤️
                            </motion.button>

                            {/* No Button Container */}
                            <div className="relative">
                                <AnimatePresence>
                                    {noBtnState.attempts >= 2 && noBtnState.attempts < 5 && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: -45, x: noBtnState.x }}
                                            exit={{ opacity: 0 }}
                                            className="absolute left-0 right-0 mx-auto text-center whitespace-nowrap -top-12 text-sasha-pink font-medium text-sm md:text-base pointer-events-none"
                                        >
                                            Hehe… you sure? 😌
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <motion.button
                                    animate={{
                                        x: noBtnState.x,
                                        y: noBtnState.y,
                                        opacity: noBtnState.attempts >= 5 ? 0.5 : 1,
                                        scale: noBtnState.attempts >= 3 ? 0.95 : 1
                                    }}
                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                    onMouseEnter={handleNoHover}
                                    onTouchStart={handleNoHover}
                                    className={`px-10 py-5 w-full md:w-auto rounded-full bg-white/5 border border-white/10 text-white/40 font-serif text-xl md:text-2xl hover:bg-white/10 transition-colors backdrop-blur-sm cursor-not-allowed`}
                                >
                                    {getNoButtonText()}
                                </motion.button>
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="accepted"
                        className="flex flex-col items-center justify-center z-20 w-full px-4 h-full relative"
                    >
                        {/* 1. Hero Message */}
                        <div className="text-center mb-16 md:mb-24 relative z-20">
                            <motion.h3
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1, ease: "easeOut" }}
                                className="text-3xl md:text-6xl font-serif text-white tracking-wide mb-6 leading-tight"
                            >
                                I’m the happiest person alive right now.
                            </motion.h3>

                            <div className="relative inline-block">
                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.8, duration: 1 }}
                                    className="text-2xl md:text-5xl font-serif text-sasha-pink drop-shadow-[0_0_15px_rgba(255,77,109,0.4)]"
                                >
                                    You just made my world complete. <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}>❤️</motion.span>
                                </motion.p>
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: "100%" }}
                                    transition={{ delay: 1.2, duration: 1.5, ease: "easeOut" }}
                                    className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 h-[1px] bg-gradient-to-r from-transparent via-sasha-pink to-transparent"
                                />
                            </div>

                            {/* 2. Subtitle (Delayed) */}
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 0.6 }}
                                transition={{ delay: 2.5, duration: 1.5 }}
                                className="text-white/60 text-lg md:text-xl font-light italic mt-12 tracking-widest uppercase"
                            >
                                Officially ours now.
                            </motion.p>
                        </div>

                        {/* 3. Menu Grid (Slide Up Delayed) */}
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 3.2, duration: 1, ease: "easeOut" }}
                            className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl px-4"
                        >
                            {menuItems.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 3.2 + (index * 0.15), duration: 0.6 }}
                                    whileHover={{ scale: 1.02, y: -5 }}
                                    onClick={item.onClick}
                                    className="relative p-6 md:p-8 rounded-xl bg-white/[0.03] border border-white/10 hover:border-sasha-pink/30 hover:bg-white/[0.08] transition-all cursor-pointer group flex items-center gap-6 overflow-hidden backdrop-blur-md shadow-lg"
                                >
                                    {/* Glass Shine */}
                                    <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-duration-500 pointer-events-none" />

                                    <div className={`p-4 rounded-full bg-white/5 text-white/70 group-hover:text-sasha-pink transition-colors ring-1 ring-white/10 group-hover:ring-sasha-pink/30`}>
                                        <item.icon size={28} strokeWidth={1.5} />
                                    </div>
                                    <span className="text-xl md:text-2xl font-serif text-white/80 group-hover:text-white transition-colors tracking-wide">
                                        {item.title}
                                    </span>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
