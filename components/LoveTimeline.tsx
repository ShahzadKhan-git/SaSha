import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";

const timelineEvents = [
    {
        id: "chapter1",
        year: "Chapter 1",
        date: "9th Jan, 2026",
        title: "First Text",
        description: "The moment we texted, the story began.",
        side: "left",
        clickable: true,
    },
    {
        id: "chapter2",
        year: "Chapter 2",
        date: "12th Jan, 2026 — Afternoon",
        title: "First Call",
        description: "Hours felt like minutes hearing your voice.",
        side: "right",
        clickable: true,
    },
    {
        id: "chapter3",
        year: "Chapter 3",
        date: "12th Jan, 2026 — Night",
        title: "First Video Call",
        description: "From whispers to seeing your smile.",
        side: "left",
        clickable: true,
    },
    {
        id: "chapter4",
        year: "Chapter 4",
        title: "Our Future",
        description: "To the next chapter, together.",
        side: "right",
        clickable: true,
    },
];

export default function LoveTimeline() {
    const [activeModal, setActiveModal] = useState<string | null>(null);

    const renderModalContent = () => {
        switch (activeModal) {
            case "chapter1":
                return (
                    <>
                        <div className="w-full md:w-1/2 relative h-64 md:h-auto min-h-[250px] shrink-0">
                            <Image
                                src="/photos/memory1.png"
                                alt="First Text"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-black/80" />
                        </div>
                        <div className="w-full md:w-1/2 p-6 md:p-12 flex flex-col justify-center">
                            <motion.h3
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3, duration: 0.6 }}
                                className="text-2xl md:text-5xl font-serif text-white mb-4 md:mb-6 border-b border-sasha-pink/30 pb-4 inline-block"
                            >
                                Where It All Began
                            </motion.h3>
                            <div className="space-y-3 md:space-y-4 font-serif text-base md:text-xl text-gray-300 leading-relaxed">
                                {[
                                    "The first text that changed everything.",
                                    "A simple message…",
                                    "But it started the most beautiful journey of my life.",
                                    "",
                                    "That night felt different.",
                                    "Like destiny quietly whispered your name.",
                                    "",
                                    "9th January 2026 —",
                                    "The day my world became brighter."
                                ].map((line, i) => (
                                    <motion.p
                                        key={i}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.6 + (i * 0.1), duration: 0.6 }}
                                        className={line.includes("9th January") ? "text-sasha-pink pt-4" : ""}
                                    >
                                        {line}
                                    </motion.p>
                                ))}
                            </div>
                        </div>
                    </>
                );
            case "chapter2":
                return (
                    <>
                        <div className="w-full md:w-1/2 relative h-64 md:h-auto min-h-[250px] shrink-0">
                            <Image
                                src="/photos/memory2.png"
                                alt="First Call"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-black/80" />
                        </div>
                        <div className="w-full md:w-1/2 p-6 md:p-12 flex flex-col justify-center">
                            <motion.h3
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3, duration: 0.6 }}
                                className="text-2xl md:text-5xl font-serif text-white mb-4 md:mb-6 border-b border-sasha-pink/30 pb-4 inline-block"
                            >
                                The First Call
                            </motion.h3>
                            <div className="space-y-3 md:space-y-4 font-serif text-base md:text-xl text-gray-300 leading-relaxed">
                                {[
                                    "That afternoon still feels unreal.",
                                    "We said 'just five minutes' —",
                                    "and ended up rewriting the laws of thermodynamics.",
                                    "",
                                    "Apparently heat transfer wasn't the only thing increasing.",
                                    "",
                                    "Who knew our first call would include physics,",
                                    "random jokes,",
                                    "and a laughter session that refused to end?",
                                    "",
                                    "That was the moment I realized —",
                                    "this was going to be something special."
                                ].map((line, i) => (
                                    <motion.p
                                        key={i}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.4 + (i * 0.1), duration: 0.6 }}
                                        className={line.includes("thermodynamics") || line.includes("special") ? "text-sasha-pink/90" : ""}
                                    >
                                        {line}
                                    </motion.p>
                                ))}
                            </div>
                        </div>
                    </>
                );
            case "chapter3":
                return (
                    <>
                        <div className="w-full md:w-1/2 relative h-64 md:h-auto min-h-[250px] shrink-0">
                            <Image
                                src="/photos/memory3.png"
                                alt="First Video Call"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-black/80" />
                        </div>
                        <div className="w-full md:w-1/2 p-6 md:p-12 flex flex-col justify-center">
                            <motion.h3
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3, duration: 0.6 }}
                                className="text-2xl md:text-5xl font-serif text-white mb-4 md:mb-6 border-b border-sasha-pink/30 pb-4 inline-block"
                            >
                                From Voice to Vision
                            </motion.h3>
                            <div className="space-y-3 md:space-y-4 font-serif text-base md:text-xl text-gray-300 leading-relaxed">
                                {[
                                    "From that first call…",
                                    "to seeing you on screen that night.",
                                    "",
                                    "Google Meet suddenly became the most beautiful place on earth.",
                                    "",
                                    "It wasn’t just a video call —",
                                    "it felt like the beginning of something real.",
                                    "",
                                    "Your smile through that screen",
                                    "made the distance feel smaller.",
                                    "",
                                    "That night wasn’t just pixels and WiFi —",
                                    "it was the first time I felt",
                                    "this journey had depth."
                                ].map((line, i) => (
                                    <motion.p
                                        key={i}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.4 + (i * 0.1), duration: 0.6 }}
                                        className={line.includes("pixels") || line.includes("depth") ? "text-sasha-pink/90" : ""}
                                    >
                                        {line}
                                    </motion.p>
                                ))}
                            </div>
                        </div>
                    </>
                );
            case "chapter4":
                return (
                    <div className="w-full p-8 md:p-20 flex flex-col items-center justify-center text-center">
                        <motion.h3
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                            className="text-4xl md:text-7xl font-serif text-sasha-pink mb-12 drop-shadow-[0_0_15px_rgba(255,77,109,0.3)]"
                        >
                            To The Next Chapter
                        </motion.h3>
                        <div className="space-y-6 font-serif text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl">
                            {[
                                "We've written beautiful beginnings.",
                                "We’ve laughed. We’ve argued. We’ve grown.",
                                "",
                                "Now let’s write the rest —",
                                "together.",
                                "",
                                "Page by page. Moment by moment.",
                                "",
                                "Let’s move forward,",
                                "hand in hand,",
                                "and see where this journey takes us."
                            ].map((line, i) => (
                                <motion.p
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 + (i * 0.1), duration: 0.6 }}
                                    className={
                                        line.trim() === "together." ? "text-3xl text-sasha-pink font-bold tracking-widest uppercase my-4" :
                                            line.includes("journey") ? "text-white drop-shadow-md" : ""
                                    }
                                >
                                    {line}
                                </motion.p>
                            ))}
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <section className="min-h-screen py-20 bg-sasha-black text-white px-4 md:px-10 overflow-hidden">
            <h2 className="text-4xl md:text-6xl font-serif text-center mb-20 text-sasha-pink">
                Our Journey
            </h2>

            <div className="relative max-w-4xl mx-auto">
                {/* Central Line - Hidden on small screens */}
                <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-transparent via-sasha-pink to-transparent" />

                {timelineEvents.map((event, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: index * 0.2 }}
                        viewport={{ once: true, margin: "-100px" }}
                        className={`relative flex flex-col md:flex-row items-center justify-between mb-16 md:mb-24 ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                            }`}
                    >
                        {/* Empty space for desktop layout */}
                        <div className="hidden md:block w-5/12" />

                        {/* Dot on the timeline - Adjusted for mobile */}
                        <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-sasha-pink shadow-[0_0_15px_rgba(255,77,109,0.8)] z-10" />

                        {/* Content Card */}
                        <div className="w-full pl-12 md:pl-0 md:w-5/12">
                            <motion.div
                                className={`p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 transition-all duration-300 relative group
                                    ${event.clickable ? "cursor-pointer hover:scale-[1.02] hover:border-sasha-pink/50 hover:shadow-[0_0_20px_rgba(255,77,109,0.2)]" : ""}
                                `}
                                onClick={() => event.clickable && setActiveModal(event.id)}
                            >
                                <div className="flex flex-col">
                                    <span className="text-sm font-sans text-sasha-pink tracking-widest uppercase mb-1">
                                        {event.year}
                                    </span>
                                    {event.date && (
                                        <span className="text-xs font-serif text-white/60 uppercase tracking-widest mb-3">
                                            {event.date}
                                        </span>
                                    )}
                                    <h3 className="text-2xl font-serif mb-2 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent group-hover:text-sasha-pink transition-colors">
                                        {event.title}
                                    </h3>
                                    <p className="font-sans text-gray-300 font-light leading-relaxed">
                                        {event.description}
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Cinematic Shared Modal */}
            <AnimatePresence>
                {activeModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
                        onClick={() => setActiveModal(null)}
                    >
                        {/* Close Button */}
                        <button
                            className="absolute top-6 right-6 text-white/50 hover:text-sasha-pink transition-colors z-[60]"
                        >
                            <X size={40} />
                        </button>

                        {/* Vignette Overlay */}
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,black_100%)] pointer-events-none" />

                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="relative w-full max-w-5xl bg-black/40 border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] overflow-y-auto md:overflow-hidden"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {renderModalContent()}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
