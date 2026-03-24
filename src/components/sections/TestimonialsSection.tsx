"use client";

import { useEffect, useRef, useState } from "react";

const testimonials = [
    {
        name: "Andi Prasetyo",
        location: "Jakarta",
        avatar: "AP",
        rating: 5,
        text: "Pengalaman luar biasa! Pemandu sangat ramah dan profesional. Sunrise dari kaki Merapi benar-benar magical. Pasti akan kembali lagi!",
    },
    {
        name: "Sarah Mitchell",
        location: "Australia",
        avatar: "SM",
        rating: 5,
        text: "Best adventure tour in Jogja! The lava fields are absolutely stunning. Our driver was skilled and made us feel safe the entire time. Highly recommended!",
    },
    {
        name: "Budi Santoso",
        location: "Surabaya",
        avatar: "BS",
        rating: 5,
        text: "Sudah 3x ikut tour di sini, dan selalu puas. Jeepnya terawat, rutenya seru, dan yang paling penting — AMAN. Worth every rupiah!",
    },
    {
        name: "Yuki Tanaka",
        location: "Japan",
        avatar: "YT",
        rating: 5,
        text: "素晴らしい体験でした！The volcanic landscape is breathtaking. Our guide spoke great English and shared fascinating stories about Merapi's history.",
    },
    {
        name: "Dewi Anggraini",
        location: "Bandung",
        avatar: "DA",
        rating: 5,
        text: "Paket Ultimate Expedition-nya gila sih! Full day tapi nggak kerasa capek karena seru banget. Makan siangnya juga enak. 10/10!",
    },
];

export default function TestimonialsSection() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setIsVisible(true);
            },
            { threshold: 0.1 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="testimonials"
            className="section-padding bg-volcanic-950 relative overflow-hidden"
        >
            {/* Background glow */}
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-lava-500/5 blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-lava-400 font-semibold text-sm uppercase tracking-[0.2em] mb-4 block">
                        Testimoni
                    </span>
                    <h2 className="font-heading text-5xl sm:text-6xl lg:text-7xl text-white leading-tight">
                        APA KATA
                        <span className="text-gradient-lava ml-3">MEREKA</span>
                    </h2>
                </div>

                {/* Horizontal scroll container */}
                <div
                    ref={scrollRef}
                    className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide"
                    style={{
                        scrollbarWidth: "none",
                        msOverflowStyle: "none",
                    }}
                >
                    {testimonials.map((t, i) => (
                        <div
                            key={i}
                            className={`flex-shrink-0 w-[340px] sm:w-[380px] snap-center p-6 rounded-2xl bg-volcanic-800/60 border border-volcanic-700 hover:border-lava-500/30 transition-all duration-700 group ${isVisible
                                    ? "opacity-100 translate-y-0"
                                    : "opacity-0 translate-y-8"
                                }`}
                            style={{ transitionDelay: `${i * 150}ms` }}
                        >
                            {/* Stars */}
                            <div className="flex gap-1 mb-4">
                                {[...Array(t.rating)].map((_, j) => (
                                    <span key={j} className="text-ember-400 text-lg">
                                        ★
                                    </span>
                                ))}
                            </div>

                            {/* Text */}
                            <p className="text-smoke-300 text-sm leading-relaxed mb-6 min-h-[80px]">
                                &ldquo;{t.text}&rdquo;
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-3 pt-4 border-t border-volcanic-700">
                                <div className="w-10 h-10 rounded-full bg-gradient-lava flex items-center justify-center text-white text-sm font-bold">
                                    {t.avatar}
                                </div>
                                <div>
                                    <div className="font-semibold text-white text-sm">
                                        {t.name}
                                    </div>
                                    <div className="text-xs text-smoke-400">{t.location}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Scroll hint for mobile */}
                <div className="flex justify-center mt-6 lg:hidden">
                    <span className="text-xs text-smoke-400 uppercase tracking-wider">
                        ← Geser untuk lihat lebih →
                    </span>
                </div>
            </div>
        </section>
    );
}
