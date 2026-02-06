"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

interface LyricsSyncProps {
    audioRef: React.RefObject<HTMLAudioElement | null>;
}

// Adjustable sync offset (negative = earlier, positive = later)
const SYNC_OFFSET = -0.12;

interface WordTiming {
    word: string;
    time: number;
    highlight?: boolean;
}

const lyricsData: WordTiming[] = [
    { word: "Teri", time: 0.2 },
    { word: "Aankhon", time: 0.6 },
    { word: "Ki", time: 1.0 },
    { word: "Namkeen", time: 1.5 },
    { word: "Mastiyan", time: 2.2 },

    { word: "Teri", time: 3.5 },
    { word: "Hansi", time: 4.0 },
    { word: "Ki", time: 4.5 },
    { word: "Beparwaah", time: 5.0 },
    { word: "Gustakhiyaan", time: 6.0 },

    { word: "Teri", time: 7.5 },
    { word: "Zulfon", time: 8.2 },
    { word: "Ki", time: 8.8 },
    { word: "Leharaati", time: 9.3 },
    { word: "Angdaiyaan", time: 10.2 },

    { word: "Nahi", time: 12.0 },
    { word: "Bhoolunga", time: 12.5 },
    { word: "Main", time: 13.2 },
    { word: "Jab", time: 14.0 },
    { word: "Tak", time: 14.5 },
    { word: "Hai", time: 15.0 },
    { word: "Jaan,", time: 15.5 },
    { word: "Jab", time: 16.5 },
    { word: "Tak", time: 17.0 },
    { word: "Hai", time: 17.5 },
    { word: "Jaan", time: 18.0 },
];

export default function LyricsSync({ audioRef }: LyricsSyncProps) {
    const [currentWordIndex, setCurrentWordIndex] = useState(-1);
    const animationFrameRef = useRef<number | null>(null);
    const lastIndexRef = useRef(-1); // To prevent unnecessary state updates

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const loop = () => {
            if (!audio) return;

            const currentTime = audio.currentTime;
            const adjustedTime = currentTime + SYNC_OFFSET; // Apply offset

            // Find valid active word index
            // We want the word to appear when (adjustedTime >= word.time)
            // But we also want to keep previous words visible.
            // The logic "reveal when >= timestamp" means index is the count of matched words - 1.

            let activeIndex = -1;
            for (let i = 0; i < lyricsData.length; i++) {
                if (lyricsData[i].time <= adjustedTime) {
                    activeIndex = i;
                } else {
                    break;
                }
            }

            // Only update state if index changed
            if (activeIndex !== lastIndexRef.current) {
                setCurrentWordIndex(activeIndex);
                lastIndexRef.current = activeIndex;
            }

            animationFrameRef.current = requestAnimationFrame(loop);
        };

        // Start loop
        animationFrameRef.current = requestAnimationFrame(loop);

        return () => {
            if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
        };
    }, [audioRef]);

    return (
        <div className="flex flex-wrap justify-center gap-x-3 gap-y-2 max-w-4xl px-4 text-center z-20 mt-8 mb-4 min-h-[100px]">
            {lyricsData.map((item, index) => {
                const isVisible = index <= currentWordIndex;
                const isCurrent = index === currentWordIndex;

                return (
                    <motion.span
                        key={index}
                        initial={{ opacity: 0, y: 15, filter: "blur(8px)" }}
                        animate={{
                            opacity: isVisible ? 1 : 0,
                            y: isVisible ? 0 : 15,
                            filter: isVisible ? "blur(0px)" : "blur(8px)",
                            scale: isCurrent ? 1.1 : 1,
                            textShadow: isCurrent ? "0 0 15px rgba(255, 77, 109, 0.8)" : "0 0 0px rgba(0,0,0,0)"
                        }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className={`font-serif text-2xl md:text-4xl inline-block transition-colors duration-300 ${isCurrent ? "text-sasha-pink font-bold" : "text-white/90"
                            }`}
                    >
                        {item.word}
                    </motion.span>
                );
            })}
        </div>
    );
}
