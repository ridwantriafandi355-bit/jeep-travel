"use client";

import { useEffect, useRef, useState } from "react";

const images = [
    {
        src: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=600&q=80",
        alt: "Jeep melintasi medan lava Merapi",
        caption: "Lava Trail",
        span: "md:col-span-2 md:row-span-2",
    },
    {
        src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80",
        alt: "Sunrise dari kaki Merapi",
        caption: "Sunrise View",
        span: "",
    },
    {
        src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&q=80",
        alt: "Puncak Merapi di kejauhan",
        caption: "Summit View",
        span: "",
    },
    {
        src: "https://images.unsplash.com/photo-1570641963303-92ce4845ed4c?w=400&q=80",
        alt: "Konvoi jeep di jalur gunung",
        caption: "Convoy Ride",
        span: "",
    },
    {
        src: "https://images.unsplash.com/photo-1600781209673-0e9d2e09d44d?w=400&q=80",
        alt: "Batu alien Merapi",
        caption: "Alien Rock",
        span: "",
    },
    {
        src: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&q=80",
        alt: "Trekking di jalur vulkanik",
        caption: "Volcanic Trek",
        span: "md:col-span-2",
    },
];

export default function GallerySection() {
    const [isVisible, setIsVisible] = useState(false);
    const [lightbox, setLightbox] = useState<number | null>(null);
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
        <>
            <section
                ref={sectionRef}
                id="gallery"
                className="section-padding bg-volcanic-900 relative"
            >
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <span className="text-lava-400 font-semibold text-sm uppercase tracking-[0.2em] mb-4 block">
                            Galeri
                        </span>
                        <h2 className="font-heading text-5xl sm:text-6xl lg:text-7xl text-white leading-tight">
                            MOMEN
                            <span className="text-gradient-lava ml-3">EPIK</span>
                        </h2>
                    </div>

                    {/* Bento Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        {images.map((img, i) => (
                            <div
                                key={i}
                                className={`relative group rounded-2xl overflow-hidden cursor-pointer ${img.span
                                    } ${isVisible
                                        ? "opacity-100 translate-y-0"
                                        : "opacity-0 translate-y-8"
                                    } transition-all duration-700`}
                                style={{ transitionDelay: `${i * 100}ms` }}
                                onClick={() => setLightbox(i)}
                            >
                                <img
                                    src={img.src}
                                    alt={img.alt}
                                    className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${img.span.includes("row-span-2") ? "h-full min-h-[400px]" : "h-56 md:h-64"
                                        }`}
                                />
                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-volcanic-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                                    <span className="font-heading text-xl text-white">
                                        {img.caption}
                                    </span>
                                </div>
                                {/* Corner accent */}
                                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-volcanic-900/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <span className="text-white text-sm">🔍</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Lightbox */}
            {lightbox !== null && (
                <div
                    className="fixed inset-0 z-[100] bg-volcanic-950/95 flex items-center justify-center p-4"
                    onClick={() => setLightbox(null)}
                >
                    <button
                        onClick={() => setLightbox(null)}
                        className="absolute top-6 right-6 text-white text-3xl hover:text-lava-400 transition-colors"
                    >
                        ✕
                    </button>
                    <img
                        src={images[lightbox].src.replace("w=600", "w=1200").replace("w=400", "w=1200")}
                        alt={images[lightbox].alt}
                        className="max-w-full max-h-[85vh] rounded-xl object-contain animate-fade-in"
                    />
                    <div className="absolute bottom-8 text-center">
                        <span className="font-heading text-2xl text-white">
                            {images[lightbox].caption}
                        </span>
                    </div>
                </div>
            )}
        </>
    );
}
