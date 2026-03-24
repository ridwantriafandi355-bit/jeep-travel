"use client";

import { useEffect, useRef, useState } from "react";

export default function HeroSection() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const stats = [
        { value: "10K+", label: "Happy Riders" },
        { value: "4.9", label: "Rating ★" },
        { value: "8", label: "Rute Seru" },
        { value: "15+", label: "Tahun Pengalaman" },
    ];

    return (
        <section
            ref={sectionRef}
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src="https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=1920&q=80"
                    alt="Mount Merapi volcanic landscape"
                    className="w-full h-full object-cover"
                />
                {/* Dark overlays */}
                <div className="absolute inset-0 bg-gradient-to-b from-volcanic-950/70 via-volcanic-900/50 to-volcanic-950/90" />
                <div className="absolute inset-0 bg-gradient-to-r from-volcanic-950/60 to-transparent" />
                {/* Lava glow at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-lava-500/10 to-transparent" />
            </div>

            {/* Floating particles effect */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(6)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 rounded-full bg-lava-400/40 animate-float"
                        style={{
                            left: `${15 + i * 15}%`,
                            top: `${20 + (i % 3) * 25}%`,
                            animationDelay: `${i * 0.5}s`,
                            animationDuration: `${3 + i * 0.5}s`,
                        }}
                    />
                ))}
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                {/* Badge */}
                <div
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border border-lava-500/30 bg-lava-500/10 mb-8 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    <span className="w-2 h-2 rounded-full bg-lava-400 animate-glow-pulse" />
                    <span className="text-sm text-lava-300 font-medium tracking-wide">
                        #1 Jeep Tour di Yogyakarta
                    </span>
                </div>

                {/* Main Headline */}
                <h1
                    className={`font-heading text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-white leading-none mb-6 transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    CONQUER
                    <br />
                    <span className="text-gradient-lava">THE VOLCANO</span>
                </h1>

                {/* Subtitle */}
                <p
                    className={`max-w-2xl mx-auto text-lg sm:text-xl text-smoke-300 mb-10 leading-relaxed transition-all duration-1000 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    Jelajahi medan lava Gunung Merapi dengan jeep tangguh kami. Rasakan
                    petualangan yang tak terlupakan di jantung Yogyakarta.
                </p>

                {/* CTAs */}
                <div
                    className={`flex flex-col sm:flex-row gap-4 justify-center mb-16 transition-all duration-1000 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    <a
                        href="#packages"
                        className="bg-gradient-lava text-white font-bold text-lg px-8 py-4 rounded-xl hover:shadow-[0_0_30px_rgba(255,69,0,0.5)] transition-all duration-300 tracking-wide uppercase"
                    >
                        Lihat Paket Tour →
                    </a>
                    <a
                        href="#contact"
                        className="border-2 border-smoke-400/30 text-white font-semibold text-lg px-8 py-4 rounded-xl hover:border-lava-400/50 hover:bg-lava-500/10 transition-all duration-300 tracking-wide uppercase"
                    >
                        Hubungi Kami
                    </a>
                </div>

                {/* Stats Bar */}
                <div
                    className={`grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-3xl mx-auto transition-all duration-1000 delay-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    {stats.map((stat, i) => (
                        <div key={i} className="text-center">
                            <div className="font-heading text-3xl sm:text-4xl text-white">
                                {stat.value}
                            </div>
                            <div className="text-xs sm:text-sm text-smoke-400 mt-1 uppercase tracking-wider">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float">
                <span className="text-xs text-smoke-400 uppercase tracking-widest">
                    Scroll
                </span>
                <div className="w-6 h-10 border-2 border-smoke-400/40 rounded-full flex justify-center">
                    <div className="w-1.5 h-3 bg-lava-400 rounded-full mt-2 animate-slide-down" />
                </div>
            </div>
        </section>
    );
}
