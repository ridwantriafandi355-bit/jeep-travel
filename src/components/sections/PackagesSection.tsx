"use client";

import { useEffect, useRef, useState } from "react";

const packages = [
    {
        name: "Sunrise Explorer",
        duration: "2 Jam",
        price: "Rp 350.000",
        priceNote: "/jeep (maks 4 orang)",
        image:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
        badge: null,
        highlights: [
            "Sunrise dari kaki Merapi",
            "Hamparan lava 2010",
            "Museum Mini Sisa Hartaku",
            "1x spot foto ikonik",
        ],
        description:
            "Paket singkat untuk menikmati keindahan sunrise dari kaki Gunung Merapi.",
    },
    {
        name: "Lava Trail Adventure",
        duration: "4 Jam",
        price: "Rp 600.000",
        priceNote: "/jeep (maks 4 orang)",
        image:
            "https://images.unsplash.com/photo-1570641963303-92ce4845ed4c?w=600&q=80",
        badge: "POPULER",
        highlights: [
            "Semua rute Sunrise Explorer",
            "Bunker Kaliadem",
            "Alien Stone (Batu Alien)",
            "Kali Kuning & air terjun",
            "3x spot foto ikonik",
            "Snack & minuman",
        ],
        description:
            "Paket terlaris kami! Jelajahi rute-rute paling menantang dan ikonik di Merapi.",
    },
    {
        name: "Ultimate Expedition",
        duration: "Full Day (8 Jam)",
        price: "Rp 1.200.000",
        priceNote: "/jeep (maks 4 orang)",
        image:
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80",
        badge: "PREMIUM",
        highlights: [
            "Semua rute Lava Trail",
            "Merapi lava trail terluar",
            "Desa wisata & budaya lokal",
            "Makan siang tradisional",
            "Trekking ringan summit view",
            "Guide pribadi premium",
            "Free merchandise eksklusif",
        ],
        description:
            "Pengalaman Merapi paling lengkap. Full day adventure dengan semua yang terbaik.",
    },
];

export default function PackagesSection() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);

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
            id="packages"
            className="section-padding bg-volcanic-950 relative overflow-hidden"
        >
            {/* Background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-lava-500/5 blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-lava-400 font-semibold text-sm uppercase tracking-[0.2em] mb-4 block">
                        Paket Tour
                    </span>
                    <h2 className="font-heading text-5xl sm:text-6xl lg:text-7xl text-white leading-tight">
                        PILIH
                        <span className="text-gradient-lava ml-3">PETUALANGANMU</span>
                    </h2>
                </div>

                {/* Package Cards */}
                <div className="grid md:grid-cols-3 gap-8">
                    {packages.map((pkg, i) => (
                        <div
                            key={i}
                            className={`relative group rounded-2xl overflow-hidden border transition-all duration-700 hover:scale-[1.02] ${pkg.badge === "POPULER"
                                    ? "border-lava-500/50 shadow-[0_0_30px_rgba(255,69,0,0.15)]"
                                    : "border-volcanic-700 hover:border-lava-500/30"
                                } ${isVisible
                                    ? "opacity-100 translate-y-0"
                                    : "opacity-0 translate-y-12"
                                }`}
                            style={{ transitionDelay: `${i * 200}ms` }}
                        >
                            {/* Badge */}
                            {pkg.badge && (
                                <div className="absolute top-4 right-4 z-20">
                                    <span
                                        className={`text-xs font-bold px-3 py-1.5 rounded-full ${pkg.badge === "POPULER"
                                                ? "bg-gradient-lava text-white"
                                                : "bg-white/10 text-lava-300 border border-lava-500/30"
                                            }`}
                                    >
                                        {pkg.badge === "POPULER" ? "🔥 " : "⭐ "}
                                        {pkg.badge}
                                    </span>
                                </div>
                            )}

                            {/* Image */}
                            <div className="relative h-52 overflow-hidden">
                                <img
                                    src={pkg.image}
                                    alt={pkg.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-volcanic-950 to-transparent" />
                                <div className="absolute bottom-4 left-5">
                                    <span className="text-xs text-smoke-400 uppercase tracking-wider">
                                        {pkg.duration}
                                    </span>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6 bg-volcanic-800">
                                <h3 className="font-heading text-2xl text-white mb-2">
                                    {pkg.name}
                                </h3>
                                <p className="text-sm text-smoke-400 mb-5">{pkg.description}</p>

                                {/* Highlights */}
                                <ul className="space-y-2 mb-6">
                                    {pkg.highlights.map((hl, j) => (
                                        <li
                                            key={j}
                                            className="flex items-start gap-2 text-sm text-smoke-300"
                                        >
                                            <span className="text-lava-400 mt-0.5 flex-shrink-0">
                                                ✓
                                            </span>
                                            {hl}
                                        </li>
                                    ))}
                                </ul>

                                {/* Price + CTA */}
                                <div className="border-t border-volcanic-700 pt-5">
                                    <div className="mb-4">
                                        <span className="font-heading text-3xl text-white">
                                            {pkg.price}
                                        </span>
                                        <span className="text-xs text-smoke-400 ml-2">
                                            {pkg.priceNote}
                                        </span>
                                    </div>
                                    <a
                                        href="#contact"
                                        className={`block text-center py-3 rounded-xl font-semibold transition-all duration-300 ${pkg.badge === "POPULER"
                                                ? "bg-gradient-lava text-white hover:shadow-[0_0_25px_rgba(255,69,0,0.4)]"
                                                : "border-2 border-volcanic-600 text-white hover:border-lava-500/50 hover:bg-lava-500/10"
                                            }`}
                                    >
                                        Pesan Sekarang
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
