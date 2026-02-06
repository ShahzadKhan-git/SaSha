"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X, Sparkles, Heart, CheckCircle, RefreshCcw, ArrowLeft } from "lucide-react";
import confetti from "canvas-confetti";
import FloatingHearts from "./FloatingHearts";

interface RequestsQuizProps {
    onClose: () => void;
}

const questions = [
    {
        id: 1,
        question: "Would you officially mention me in your story with a cute AI-generated image one day just like the Aaryan Khan's story? 😌",
        options: [
            "Obviously yes, he deserves it.",
            "Of course, I'll make it aesthetic too.",
            "Already planning it secretly.",
            "I was waiting for you to ask."
        ],
        successTitle: "That’s my girl 😌✨",
        successMsg: "Official announcement loading soon...",
        effect: "confetti"
    },
    {
        id: 2,
        question: "Will you please check my Insta reels and messages properly? Please, please, please 🥺",
        options: [
            "Yes baba, I will watch everything.",
            "I already stalk you secretly.",
            "Your reels > everyone else's.",
            "I’ll reply faster from now on."
        ],
        successTitle: "Good.",
        successMsg: "Because your attention is my oxygen. 💕",
        effect: "hearts"
    },
    {
        id: 3,
        question: "When are we planning to meet soon? 👀",
        options: [
            "ASAP.",
            "This month.",
            "I’m already checking tickets.",
            "I can't wait anymore."
        ],
        successTitle: "Perfect.",
        successMsg: "I’m counting days already.",
        effect: "glow"
    },
    {
        id: 4,
        question: "Promise me one thing... will you always keep smiling? 🌸",
        options: [
            "Only if you stay.",
            "For you, always.",
            "Your happiness = my smile.",
            "I promise."
        ],
        successTitle: "That’s all I wanted.",
        successMsg: "You just made my day again.",
        effect: "float"
    }
];

export default function RequestsQuiz({ onClose }: RequestsQuizProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [showFeedback, setShowFeedback] = useState(false);
    const [isFinished, setIsFinished] = useState(false);
    const [feedbackVisible, setFeedbackVisible] = useState(false); // Controls animation state

    const currentQ = questions[currentIndex];

    const handleAnswer = () => {
        // Trigger specific effect
        triggerEffect(currentQ.effect);

        setShowFeedback(true);
        setTimeout(() => setFeedbackVisible(true), 50);

        // Auto advance after delay
        setTimeout(() => {
            setFeedbackVisible(false);
            if (currentIndex < questions.length - 1) {
                setTimeout(() => {
                    setShowFeedback(false);
                    setCurrentIndex(prev => prev + 1);
                }, 500);
            } else {
                setTimeout(() => {
                    setShowFeedback(false);
                    setIsFinished(true);
                }, 500);
            }
        }, 3000);
    };

    const triggerEffect = (type: string) => {
        if (type === "confetti") {
            confetti({
                particleCount: 150,
                spread: 100,
                origin: { y: 0.6 },
                colors: ['#ff4d8d', '#ffffff', '#ffccd5']
            });
        }
        // Other effects handled via react state/layout mainly
    };

    const handleReplay = () => {
        setCurrentIndex(0);
        setIsFinished(false);
        setShowFeedback(false);
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden transition-colors duration-1000 ${currentQ.effect === 'glow' && showFeedback ? 'bg-sasha-pink/20' : 'bg-[#0f0f12]'}`}
        >
            {/* Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,77,109,0.1)_0%,transparent_70%)]" />
                {/* Floating Particles */}
                <FloatingHearts />
            </div>

            {/* Close Button */}
            <button
                onClick={onClose}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/50 hover:text-white transition-colors z-50"
            >
                <X size={24} />
            </button>

            <AnimatePresence mode="wait">
                {!isFinished ? (
                    !showFeedback ? (
                        <motion.div
                            key={`q-${currentQ.id}`}
                            initial={{ opacity: 0, x: 50, scale: 0.95 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: -50, scale: 0.95 }}
                            transition={{ duration: 0.5, ease: "circOut" }}
                            className="w-full max-w-2xl px-6 relative z-10"
                        >
                            {/* Header */}
                            {currentIndex === 0 && (
                                <motion.div
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-center mb-10"
                                >
                                    <h2 className="text-3xl md:text-5xl font-serif text-white mb-3">
                                        Just 4 tiny promises 💖
                                    </h2>
                                    <p className="text-white/60 font-light italic">
                                        Answer honestly... but I already know the answers 😉
                                    </p>
                                </motion.div>
                            )}

                            {/* Question Card */}
                            <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 p-8 md:p-10 rounded-2xl shadow-2xl">
                                <h3 className="text-xl md:text-3xl font-serif text-white mb-8 leading-relaxed">
                                    {currentQ.question}
                                </h3>

                                <div className="grid gap-4">
                                    {currentQ.options.map((opt, idx) => (
                                        <motion.button
                                            key={idx}
                                            whileHover={{ scale: 1.02, backgroundColor: "rgba(255, 77, 141, 0.15)", borderColor: "rgba(255, 77, 141, 0.4)" }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={handleAnswer}
                                            className="w-full text-left p-4 md:p-5 rounded-xl border border-white/10 bg-white/5 text-white/90 font-medium transition-all hover:shadow-[0_0_15px_rgba(255,77,141,0.2)]"
                                        >
                                            {opt}
                                        </motion.button>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-6 flex justify-center gap-2">
                                {questions.map((_, idx) => (
                                    <div key={idx} className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-8 bg-sasha-pink' : 'w-2 bg-white/20'}`} />
                                ))}
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key={`feedback-${currentQ.id}`}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.1 }}
                            className="text-center px-6 relative z-20"
                        >
                            {currentQ.effect === 'hearts' && (
                                <div className="absolute inset-0 pointer-events-none flex justify-center items-center">
                                    <motion.div animate={{ scale: [1, 1.5, 2], opacity: [1, 0] }} transition={{ duration: 1 }} className="text-9xl opacity-20">💖</motion.div>
                                </div>
                            )}

                            <motion.div
                                animate={currentQ.effect === 'glow' ? { textShadow: "0 0 30px #ff4d6d" } : {}}
                            >
                                <h2 className="text-4xl md:text-6xl font-serif text-sasha-pink mb-6 drop-shadow-lg">
                                    {currentQ.successTitle}
                                </h2>
                                <p className="text-2xl md:text-3xl text-white font-light">
                                    {currentQ.successMsg}
                                </p>
                            </motion.div>
                        </motion.div>
                    )
                ) : (
                    <motion.div
                        key="final"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center px-6 max-w-2xl"
                    >
                        <div className="mb-8 relative inline-block">
                            <div className="absolute inset-0 bg-sasha-pink/30 blur-3xl rounded-full" />
                            <CheckCircle size={80} className="text-sasha-pink relative z-10 mx-auto" strokeWidth={1.5} />
                        </div>

                        <h2 className="text-4xl md:text-6xl font-serif text-white mb-6">
                            You officially accepted all my requests 💕
                        </h2>

                        <div className="flex flex-col gap-4 mt-12 w-full max-w-sm mx-auto">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={onClose}
                                className="w-full py-4 rounded-full bg-gradient-to-r from-sasha-pink to-rose-500 text-white font-medium text-lg shadow-lg shadow-rose-500/30 flex items-center justify-center gap-2"
                            >
                                <ArrowLeft size={20} />
                                Back to Love Menu
                            </motion.button>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleReplay}
                                className="w-full py-4 rounded-full bg-white/5 border border-white/10 text-white/80 font-medium text-lg hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
                            >
                                <RefreshCcw size={20} />
                                Replay This Cute Quiz
                            </motion.button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
