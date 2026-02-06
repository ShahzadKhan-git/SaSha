"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { X, Heart, Smile } from "lucide-react";
import confetti from "canvas-confetti";

interface CinematicProposalProps {
    onClose: () => void;
}

const lyrics = [
    { start: 0, end: 3, text: "Adhoori chahatein meri," },
    { start: 3, end: 6, text: "Adhoori dastan meri" },
    { start: 6, end: 9, text: "Meray jazby adhooray hai," },
    { start: 9, end: 12, text: "Meri khuwahish k paimany adhooray hai" },
    { start: 12, end: 16, text: "Mohabbat k meray honton py,\nAfsaany adhooray hain" },
    { start: 16, end: 20, text: "Adhooray pan ki ek dunya\nmeray charon taraf hy," },
    { start: 20, end: 24, text: "Phir bhi apnay Dil ki sub\nGehraiyon k sath," },
    { start: 24, end: 27, text: "Sub sachaiyon k sath" },
    { start: 27, end: 32, text: "Mein iqrar karta hun,\nMein tum sy \"Pyaar\" karta hun.....", special: true },
];

export default function CinematicProposal({ onClose }: CinematicProposalProps) {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [currentTime, setCurrentTime] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isFinished, setIsFinished] = useState(false);
    const [hugCount, setHugCount] = useState(0);
    const [accepted, setAccepted] = useState(false);

    // Lock body scroll
    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "unset";
        };
    }, []);

    useEffect(() => {
        // Fade in
        const timer = setTimeout(() => {
            if (audioRef.current) {
                audioRef.current.volume = 0.5;
                audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {
                    // Autoplay blocked, waiting for interaction
                });
            }
        }, 800);

        return () => {
            if (audioRef.current) audioRef.current.pause();
        };
    }, []);

    const handleTimeUpdate = () => {
        if (audioRef.current) {
            setCurrentTime(audioRef.current.currentTime);
            // End detection
            if (audioRef.current.currentTime >= 32 && !isFinished) {
                setTimeout(() => setIsFinished(true), 2000);
            }
        }
    };

    const handleAccept = () => {
        setAccepted(true);
        triggerMassiveConfetti();
        // Play romantic instrumental would go here if we had another file, for now we let silence or loop logic handle it
    };

    const triggerMassiveConfetti = () => {
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 45, spread: 360, ticks: 100, zIndex: 100 };

        const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

        const interval: any = setInterval(function () {
            const timeLeft = animationEnd - Date.now();
            if (timeLeft <= 0) return clearInterval(interval);

            const particleCount = 100 * (timeLeft / duration);
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { y: 0.1 }, gravity: 1.5, drift: 0 }); // Rain
        }, 200);
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1 } }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black overflow-hidden font-serif"
        >
            <audio
                ref={audioRef}
                src="/music/Adhuri_chahte.mp3"
                onTimeUpdate={handleTimeUpdate}
                onEnded={() => setIsFinished(true)}
            />

            {/* Cinematic Background */}
            <div className="absolute inset-0 z-0">
                <motion.div
                    initial={{ scale: 1 }}
                    animate={{ scale: 1.08 }}
                    transition={{ duration: 30, ease: "linear" }}
                    className="absolute inset-0 bg-[url('/photos/hero.png')] bg-cover bg-center"
                />
                <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
                <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_20%,black_100%)]" />
            </div>

            {/* Particles */}
            <div className="absolute inset-0 pointer-events-none z-10">
                {Array.from({ length: 30 }).map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{
                            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                            y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
                            opacity: 0,
                        }}
                        animate={{
                            y: [0, -100],
                            opacity: [0, 0.4, 0],
                        }}
                        transition={{
                            duration: Math.random() * 10 + 10,
                            repeat: Infinity,
                            delay: Math.random() * 5,
                        }}
                        className="absolute w-1 h-1 bg-amber-100/30 rounded-full blur-[1px]"
                    />
                ))}
            </div>

            {/* Back Button (Subtle) */}
            <button
                onClick={onClose}
                className="absolute top-6 right-6 p-2 rounded-full text-white/20 hover:text-white/80 transition-colors z-50 hover:bg-white/5"
            >
                <X size={24} />
            </button>

            {/* Main Content Area - Fixed Height Container */}
            <div className="relative z-20 w-full h-[100vh] flex items-center justify-center">
                <div className="w-full max-w-4xl max-h-[75vh] md:max-h-[80vh] overflow-hidden flex flex-col items-center justify-center px-4 md:px-6">
                    <AnimatePresence mode="wait">
                        {!isFinished && !accepted && lyrics.map((line, index) => {
                            const isActive = currentTime >= line.start && currentTime < line.end;
                            const isPast = currentTime >= line.end;

                            if (!isActive && !isPast) return null;

                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20, filter: "blur(5px)" }}
                                    animate={{
                                        opacity: isActive ? 1 : 0.3,
                                        y: 0,
                                        filter: isActive ? "blur(0px)" : "blur(2px)",
                                        scale: isActive && line.special ? 1.1 : 1,
                                        textShadow: isActive && line.special ? "0 0 30px rgba(255, 46, 99, 0.6)" : "none"
                                    }}
                                    className={`text-2xl md:text-5xl text-white mb-6 md:mb-10 leading-relaxed text-center
                                        ${line.special ? "font-semibold tracking-wide text-rose-100" : "font-light"}
                                    `}
                                >
                                    {line.text.split('\n').map((t, i) => (
                                        <span key={i} className="block">{t}</span>
                                    ))}
                                </motion.div>
                            );
                        })}

                        {/* Final Proposal Screen */}
                        {isFinished && !accepted && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 2 }}
                                className="flex flex-col items-center gap-6 md:gap-10 text-center"
                            >
                                <h2 className="text-3xl md:text-7xl font-serif text-white tracking-tight leading-tight">
                                    Dear..!<br />
                                    <span className="text-lg md:text-4xl font-light text-white/80 mt-4 block tracking-widest uppercase">Will you complete my adhoori duniya?</span>
                                </h2>

                                <div className="flex flex-col md:flex-row gap-4 md:gap-6 mt-4 md:mt-8">
                                    <motion.button
                                        whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255, 46, 99, 0.4)" }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={handleAccept}
                                        className="px-8 md:px-10 py-3 md:py-4 bg-white/10 backdrop-blur-md border border-rose-500/30 text-rose-100 text-lg md:text-xl font-serif rounded-full hover:bg-rose-500/20 transition-all shadow-xl"
                                    >
                                        Yes ❤️
                                    </motion.button>

                                    <motion.button
                                        whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.1)" }}
                                        onClick={() => setHugCount(p => p + 1)}
                                        className="px-6 md:px-8 py-3 md:py-4 bg-transparent border border-white/10 text-white/50 text-base md:text-lg font-serif rounded-full hover:text-white transition-all backdrop-blur-sm"
                                    >
                                        I need one more hug first 😌
                                    </motion.button>
                                </div>

                                {/* Hug Response */}
                                <AnimatePresence>
                                    {hugCount > 0 && (
                                        <motion.div
                                            key={hugCount}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                            className="text-rose-300 italic text-base md:text-lg mt-2 flex items-center gap-2"
                                        >
                                            Come here then 😌 <Smile size={20} />
                                            {Array.from({ length: hugCount }).map((_, i) => (
                                                <span key={i}>❤️</span>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        )}

                        {/* Celebration Screen */}
                        {accepted && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 1 }}
                                className="relative z-30 flex flex-col items-center text-center"
                            >
                                <h2 className="text-2xl md:text-6xl font-serif text-white mb-6 leading-tight">
                                    You just made my world complete. ❤️
                                </h2>
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: "80%" }}
                                    transition={{ delay: 0.5, duration: 1.5 }}
                                    className="h-[2px] bg-rose-500 rounded-full mb-8 mx-auto"
                                />
                                <p className="text-lg md:text-3xl text-white/80 font-light italic">
                                    I am the happiest person alive.
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Accepted Background Shift */}
            {accepted && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 2 }}
                    className="absolute inset-0 bg-gradient-to-br from-rose-900/40 via-black/60 to-black z-0 pointer-events-none"
                />
            )}
        </motion.div>
    );
}
