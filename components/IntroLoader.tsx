"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

interface IntroLoaderProps {
    onComplete: () => void;
}

export default function IntroLoader({ onComplete }: IntroLoaderProps) {
    const [textStage, setTextStage] = useState(0);

    useEffect(() => {
        // Stage 0: "Some stories aren't written..."
        const timer1 = setTimeout(() => setTextStage(1), 1000);
        // Stage 1: "...they are felt."
        const timer2 = setTimeout(() => setTextStage(2), 3500);
        // Stage 2: Finish
        const timer3 = setTimeout(() => onComplete(), 6000);

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
            clearTimeout(timer3);
        };
    }, [onComplete]);

    return (
        <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black text-white px-4 overflow-hidden"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1.5, ease: "easeInOut" } }}
        >
            {/* Cinematic Grain Overlay */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.07] mix-blend-overlay">
                <div className="w-[300%] h-[300%] absolute top-[-100%] left-[-100%] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] animate-grain"></div>
            </div>

            {/* Radial Glow Behind Text */}
            <div className="absolute inset-0 z-0 flex items-center justify-center">
                <div className="w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-sasha-pink/20 rounded-full blur-[100px] animate-pulse" />
            </div>

            <div className="relative z-10 text-center font-serif text-2xl md:text-5xl lg:text-6xl font-light tracking-wide italic opacity-90">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{
                        opacity: textStage === 1 || textStage === 2 ? 1 : 0,
                        y: textStage === 1 || textStage === 2 ? 0 : -10,
                    }}
                    transition={{ duration: 1 }}
                    className="mb-6"
                >
                    Some stories aren’t written...
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{
                        opacity: textStage === 2 ? 1 : 0,
                        y: textStage === 2 ? 0 : -10,
                    }}
                    transition={{ duration: 1 }}
                >
                    they are <span className="text-sasha-pink drop-shadow-[0_0_10px_rgba(255,77,109,0.5)]">felt</span>.
                </motion.div>
            </div>

            {/* Subtle heartbeat animation */}
            <motion.div
                className="absolute bottom-10 z-10"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
                <Heart size={24} className="text-sasha-pink/50" fill="currentColor" />
            </motion.div>
        </motion.div>
    );
}
