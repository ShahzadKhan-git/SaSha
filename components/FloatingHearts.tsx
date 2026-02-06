"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

export default function FloatingHearts() {
    const [hearts, setHearts] = useState<{ id: number; left: string; delay: string; size: number }[]>([]);

    useEffect(() => {
        // Generate static hearts on mount to avoid hydration mismatch
        const newHearts = Array.from({ length: 20 }).map((_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            delay: `${Math.random() * 5}s`,
            size: Math.random() * 20 + 10, // 10px to 30px
        }));
        setHearts(newHearts);
    }, []);

    return (
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
            {hearts.map((heart) => (
                <div
                    key={heart.id}
                    className="absolute bottom-0 text-sasha-pink animate-float-heart opacity-0"
                    style={{
                        left: heart.left,
                        animationDelay: heart.delay,
                    }}
                >
                    <Heart size={heart.size} fill="currentColor" stroke="none" />
                </div>
            ))}
        </div>
    );
}
