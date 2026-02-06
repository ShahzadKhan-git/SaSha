"use client";

import { motion } from "framer-motion";

const shayaris = [
    {
        id: 1,
        text: "Tum jo mil gaye ho, to yeh lagta hai,\nKe jahan mil gaya.",
        sub: "Now that I have found you, it feels like I have found the world.",
    },
    {
        id: 2,
        text: "Tere bina zindagi se koi shikwa to nahi,\nTere bina zindagi bhi lekin zindagi to nahi.",
        sub: "I have no complaints about life without you, but life without you isn't really life.",
    },
    {
        id: 3,
        text: "Ishq woh nahi jo tujhe mera kar de,\nIshq woh hai jo tujhe kisi aur ka na hone de.",
        sub: "Love isn't what makes you mine, it's what keeps you from being anyone else's.",
    },
];

export default function ShayariSection() {
    return (
        <section className="min-h-screen py-20 px-4 flex flex-col items-center justify-center bg-gradient-to-b from-sasha-black to-sasha-black/90 relative overflow-hidden">
            {/* Background blobs for glassmorphism effect */}
            <div className="absolute top-1/4 left-10 w-72 h-72 bg-sasha-pink/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px]" />

            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="font-sans text-sasha-pink mb-10 tracking-widest uppercase text-sm"
            >
                Words of Love
            </motion.p>

            <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {shayaris.map((item, index) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: index * 0.2 }}
                        viewport={{ once: true }}
                        className="group relative p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md shadow-2xl hover:bg-white/10 transition-colors duration-500"
                    >
                        <div className="absolute -top-4 -left-4 text-6xl text-sasha-pink/20 font-serif">"</div>
                        <p className="font-serif text-xl sm:text-2xl text-white mb-4 leading-relaxed whitespace-pre-line">
                            {item.text}
                        </p>
                        <p className="font-sans text-sm text-gray-400 font-light italic">
                            {item.sub}
                        </p>
                        <div className="absolute bottom-4 right-4 w-2 h-2 rounded-full bg-sasha-pink opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
