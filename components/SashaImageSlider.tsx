"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { X } from "lucide-react";
import FloatingHearts from "./FloatingHearts";
import LyricsSync from "./LyricsSync";

const IMAGE_AUDIO_MAP: Record<string, string> = {
    "eye.webp": "/music/Teri_ankhon_ki.mp3",
    "lo1.png": "/music/Ishq_De_Fanniyar.mp3",
    "lo2.png": "/music/Madira.mp3",
    "lo3.png": "/music/Maharani.mp3",
    "lo4.png": "/music/Bargad.mp3",
    "lo5.png": "/music/Tu_Chahiye.mp3",
    "lo6.png": "/music/Maahi_Maahi.mp3",
    "lo7.png": "/music/Ishq_Sufiyana.mp3",
    // Fallback for any unmapped images
    "default": "/music/Bargad.mp3"
};

export default function SashaImageSlider() {
    const [images, setImages] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const audioRef = useRef<HTMLAudioElement>(null);
    const fadeIntervalRef = useRef<NodeJS.Timeout | null>(null);

    // Audio Playback Logic
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        // Helper to clear any existing fades
        const clearFade = () => {
            if (fadeIntervalRef.current) {
                clearInterval(fadeIntervalRef.current);
                fadeIntervalRef.current = null;
            }
        };

        if (selectedImage) {
            // Determine song
            let songSrc = IMAGE_AUDIO_MAP["default"];
            for (const key in IMAGE_AUDIO_MAP) {
                if (selectedImage.includes(key)) {
                    songSrc = IMAGE_AUDIO_MAP[key];
                    break;
                }
            }

            // includes check for absolute path safety
            const isSameSong = audio.src.includes(songSrc);

            if (!isSameSong) {
                audio.src = songSrc;
                audio.load();
            }

            clearFade();

            // Set volume low and fade in
            if (!isSameSong) audio.volume = 0;

            const startPlay = async () => {
                try {
                    await audio.play();
                    // Fade In
                    fadeIntervalRef.current = setInterval(() => {
                        if (audio.volume < 0.9) {
                            audio.volume = Math.min(0.9, audio.volume + 0.1);
                        } else {
                            clearFade();
                        }
                    }, 200);
                } catch (e) {
                    console.error("Audio play failed:", e);
                }
            };
            startPlay();

        } else {
            // Fade out and pause
            clearFade();
            if (!audio.paused) {
                fadeIntervalRef.current = setInterval(() => {
                    if (audio.volume > 0.1) {
                        audio.volume -= 0.1;
                    } else {
                        clearFade();
                        audio.pause();
                        audio.currentTime = 0;
                    }
                }, 100);
            }
        }

        return () => clearFade();
    }, [selectedImage]);

    useEffect(() => {
        async function fetchImages() {
            try {
                const res = await fetch('/api/photos');
                if (res.ok) {
                    const data = await res.json();
                    setImages(data);
                }
            } catch (error) {
                console.error("Failed to fetch images", error);
            } finally {
                setLoading(false);
            }
        }
        fetchImages();
    }, []);

    if (loading) return <div className="min-h-[50vh] flex items-center justify-center text-white/50 font-serif">Loading memories...</div>;
    if (images.length === 0) return null;

    // Helper to check if current song is Main Song (for lyrics)
    const isMainSong = selectedImage && (selectedImage.includes("eye"));

    return (
        <section className="w-full py-12 md:py-24 bg-black relative z-10 flex flex-col items-center">
            {/* Single Audio Element */}
            <audio ref={audioRef} preload="auto" />

            <div className="w-full max-w-[1200px] mx-auto px-4 md:px-0 relative">
                <Swiper
                    modules={[Autoplay, EffectFade, Navigation, Pagination]}
                    spaceBetween={0}
                    slidesPerView={1}
                    loop={true}
                    effect="fade"
                    autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
                    speed={1000}
                    navigation
                    pagination={{ clickable: true, dynamicBullets: true }}
                    className="w-full rounded-3xl overflow-hidden shadow-2xl h-[60vh] md:h-[75vh] relative group"
                >
                    {images.map((src, index) => (
                        <SwiperSlide key={index} className="relative cursor-pointer">
                            <div
                                className="relative w-full h-full"
                                onClick={() => setSelectedImage(src)}
                            >
                                <Image
                                    src={src}
                                    alt="Sasha Memory"
                                    fill
                                    className="object-cover transition-transform duration-[4000ms] ease-out scale-100 group-hover:scale-105"
                                    priority={index === 0}
                                />
                                {/* Cinematic Gradient Overlay */}
                                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Custom Styling for Swiper Navigation */}
                <style jsx global>{`
                    .swiper-button-next, .swiper-button-prev {
                        color: rgba(255, 255, 255, 0.7);
                        transition: color 0.3s;
                    }
                    .swiper-button-next:hover, .swiper-button-prev:hover {
                        color: #ff4d6d;
                    }
                    .swiper-pagination-bullet {
                        background: rgba(255, 255, 255, 0.5);
                    }
                    .swiper-pagination-bullet-active {
                        background: #ff4d6d;
                    }
                `}</style>
            </div>

            {/* Decorative Bottom Text */}
            <div className="mt-8 text-center opacity-60">
                <p className="font-serif text-sasha-pink/80 text-sm tracking-[0.2em] uppercase animate-pulse">Click to Relive</p>
            </div>

            {/* Cinematic Fullscreen Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl"
                        onClick={() => setSelectedImage(null)}
                    >
                        {/* Close Button */}
                        <button
                            className="absolute top-6 right-6 text-white/50 hover:text-sasha-pink transition-colors z-[110]"
                        >
                            <X size={40} />
                        </button>

                        {/* Vignette & Depth Effect */}
                        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] opacity-80" />

                        {/* Floating Hearts */}
                        <FloatingHearts />

                        {/* Modal Content */}
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="relative z-10 max-w-5xl max-h-[90vh] p-4 flex flex-col items-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="relative rounded-xl overflow-hidden shadow-[0_0_100px_rgba(255,77,109,0.2)] border border-white/10 mb-8">
                                <Image
                                    src={selectedImage}
                                    alt="Full Memory"
                                    width={800}
                                    height={600}
                                    className="max-h-[60vh] w-auto object-contain"
                                />
                            </div>

                            {/* Synced Lyrics - ONLY FOR MAIN IMAGE OR IMG11 (Mapped to Teri Ankhon Ki) */}
                            {isMainSong && (
                                <LyricsSync audioRef={audioRef} />
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </section>
    );
}
