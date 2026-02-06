"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { X, RefreshCcw } from "lucide-react";
import FloatingHearts from "./FloatingHearts";

interface FinalSurpriseProps {
    onReplay: () => void;
}

export default function FinalSurprise({ onReplay }: FinalSurpriseProps) {
    const letter = `To the most beautiful part of my life,

I never knew one simple 'hi'
could turn into something so meaningful.

From our first text,
to our long calls,
to laughing over nothing
and everything at once —

we built something rare.

We survived distance,
late replies,
sleepy goodnights,
and still chose each other every single day.

You became my comfort,
my favorite notification,
and the best part of my nights.

If this is just the beginning,
I can’t wait to see
how beautiful our forever looks.

With all my heart,
Yours ❤️`;

    const [displayedText, setDisplayedText] = useState("");
    const [isComplete, setIsComplete] = useState(false);
    const [showOptions, setShowOptions] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Lock body scroll
    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "unset";
        };
    }, []);

    // Typing effect
    useEffect(() => {
        let i = 0;
        setDisplayedText("");
        setIsComplete(false);
        setShowOptions(false);

        const Timer = setInterval(() => {
            if (i < letter.length) {
                setDisplayedText((prev) => prev + letter.charAt(i));
                i++;
            } else {
                setIsComplete(true);
                clearInterval(Timer);
                // Trigger options after 0.8s specific delay
                setTimeout(() => setShowOptions(true), 800);
            }
        }, 20);

        return () => clearInterval(Timer);
    }, [letter]);

    // Auto-scroll
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [displayedText]);

    return (
        <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden px-4 py-8"
        >
            {/* Background - Soft Red Textured Paper Style */}
            <div className="absolute inset-0 bg-[#fceceb]" />
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/notebook.png')] opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-br from-rose-100/50 to-red-50/50" />

            {/* Soft vignette */}
            <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_0%,rgba(255,200,200,0.3)_100%)] pointer-events-none" />

            {/* Floating Hearts in Background */}
            <div className="absolute inset-0 opacity-40 pointer-events-none">
                <FloatingHearts />
            </div>

            {/* Paper Card */}
            <motion.div
                initial={{ scale: 0.8, rotate: -5, y: 50, opacity: 0 }}
                animate={{ scale: 1, rotate: -1, y: 0, opacity: 1 }}
                transition={{
                    duration: 0.8,
                    type: "spring",
                    stiffness: 100,
                    damping: 20
                }}
                className="relative max-w-2xl w-full bg-[#fffbf0] shadow-[0_10px_40px_rgba(0,0,0,0.1),0_5px_15px_rgba(0,0,0,0.05)] p-6 md:p-10 rounded-sm md:rounded-md -rotate-1 border border-stone-100 flex flex-col max-h-[90vh]"
            >
                {/* Letter Header */}
                <div className="text-center mb-6 border-b-2 border-rose-100 pb-4 mx-auto w-3/4 flex-shrink-0">
                    <h1 className="text-3xl md:text-5xl font-serif text-rose-500 tracking-wide playfair-font">
                        Heart to Heart 💌
                    </h1>
                </div>

                {/* Scrollable Letter Body */}
                <div
                    ref={scrollRef}
                    className="font-serif text-lg md:text-xl text-stone-700 leading-relaxed md:leading-loose whitespace-pre-wrap overflow-y-auto max-h-[60vh] md:max-h-[50vh] pr-2 scrollbar-thin scrollbar-thumb-rose-200 scrollbar-track-transparent"
                >
                    {displayedText}
                    {!isComplete && (
                        <motion.span
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 0.8 }}
                            className="inline-block w-0.5 h-5 bg-rose-400 ml-1 align-middle"
                        />
                    )}
                </div>

                {/* Sliding Options Footer */}
                <AnimatePresence>
                    {showOptions && (
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="mt-6 pt-6 border-t border-rose-50 flex items-center justify-center gap-8 flex-shrink-0"
                        >
                            <motion.button
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 }}
                                onClick={onReplay}
                                className="flex items-center gap-2 text-stone-400 hover:text-stone-600 transition-colors text-sm uppercase tracking-widest font-medium group"
                            >
                                <X size={18} className="group-hover:rotate-90 transition-transform" />
                                Close
                            </motion.button>

                            <motion.button
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 }}
                                onClick={() => window.location.reload()} // Quick restart for effect
                                className="flex items-center gap-2 text-rose-400 hover:text-rose-600 transition-colors text-sm uppercase tracking-widest font-medium group"
                            >
                                <RefreshCcw size={18} className="group-hover:rotate-180 transition-transform duration-500" />
                                Read Again
                            </motion.button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </motion.section>
    );
}
