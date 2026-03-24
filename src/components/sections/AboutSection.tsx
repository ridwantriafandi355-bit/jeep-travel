"use client";

import { useEffect, useRef, useState } from "react";

export default function AboutSection() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setIsVisible(true);
            },
            { threshold: 0.2 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    const features = [
        {
            icon: "🛡️",
            title: "Keamanan Utama",
            desc: "Semua jeep dilengkapi rollbar, sabuk pengaman, dan pengemudi berpengalaman.",
        },
        {
            icon: "🏔️",
            title: "Rute Eksklusif",
            desc: "Akses ke rute-rute yang hanya bisa dijangkau oleh jeep kami.",
        },
        {
            icon: "👨‍✈️",
            title: "Guide Lokal",
            desc: "Pemandu yang lahir dan besar di kaki Merapi, penuh cerita dan pengetahuan.",
        },
        {
            icon: "📸",
            title: "Momen Epik",
            desc: "Spot-spot foto terbaik yang akan membuat feed Instagram-mu luar biasa.",
        },
    ];

    return (
        <section
            ref={sectionRef}
            id="about"
            className="section-padding bg-volcanic-900 relative overflow-hidden"
        >
            {/* Subtle background texture */}
            <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_50%_50%,rgba(255,69,0,0.1),transparent_70%)]" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Image side */}
                    <div
                        className={`relative transition-all duration-1000 ${isVisible
                                ? "opacity-100 translate-x-0"
                                : "opacity-0 -translate-x-12"
                            }`}
                    >
                        <div className="relative rounded-2xl overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1600781209673-0e9d2e09d44d?w=800&q=80"
                                alt="Jeep Merapi adventure through volcanic terrain"
                                className="w-full h-[500px] object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-volcanic-950/60 to-transparent" />
                        </div>
                        {/* Floating stat card */}
                        <div className="absolute -bottom-6 -right-4 sm:right-8 glass-dark border border-volcanic-600 rounded-xl p-5 animate-float">
                            <div className="font-heading text-4xl text-lava-400">15+</div>
                            <div className="text-sm text-smoke-400">Tahun Pengalaman</div>
                        </div>
                        {/* Decorative element */}
                        <div className="absolute -top-4 -left-4 w-20 h-20 border-2 border-lava-500/20 rounded-2xl" />
                    </div>

                    {/* Text side */}
                    <div
                        className={`transition-all duration-1000 delay-300 ${isVisible
                                ? "opacity-100 translate-x-0"
                                : "opacity-0 translate-x-12"
                            }`}
                    >
                        <span className="text-lava-400 font-semibold text-sm uppercase tracking-[0.2em] mb-4 block">
                            Tentang Kami
                        </span>
                        <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-6">
                            PETUALANGAN
                            <br />
                            <span className="text-gradient-lava">TANPA BATAS</span>
                        </h2>
                        <p className="text-smoke-300 text-lg leading-relaxed mb-8">
                            Kami bukan sekadar tour biasa. Sejak 2009, kami membawa ribuan
                            petualang menjelajahi keganasan dan keindahan Gunung Merapi.
                            Dengan armada jeep yang terawat dan tim yang berpengalaman, setiap
                            perjalanan adalah pengalaman yang mengubah cara pandangmu tentang
                            alam.
                        </p>

                        {/* Feature grid */}
                        <div className="grid sm:grid-cols-2 gap-5">
                            {features.map((item, i) => (
                                <div
                                    key={i}
                                    className="flex gap-4 p-4 rounded-xl bg-volcanic-800/50 border border-volcanic-700 hover:border-lava-500/30 transition-all duration-300 group"
                                >
                                    <span className="text-2xl flex-shrink-0 mt-1">
                                        {item.icon}
                                    </span>
                                    <div>
                                        <h3 className="font-semibold text-white group-hover:text-lava-400 transition-colors">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-smoke-400 mt-1">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
