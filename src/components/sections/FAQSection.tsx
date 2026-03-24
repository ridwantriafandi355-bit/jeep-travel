"use client";

import { useEffect, useRef, useState } from "react";

const faqs = [
    {
        q: "Apakah tour ini aman untuk anak-anak dan orang tua?",
        a: "Ya! Kami menyediakan rute yang bisa disesuaikan. Untuk anak-anak (minimal 3 tahun) dan orang tua, kami rekomendasikan paket Sunrise Explorer yang lebih santai. Semua jeep dilengkapi sabuk pengaman dan rollbar.",
    },
    {
        q: "Apa yang harus saya bawa?",
        a: "Pakailah pakaian nyaman dan sepatu tertutup. Bawa masker (untuk debu vulkanik), sunblock, kacamata hitam, dan kamera. Kami menyediakan air mineral dan masker cadangan.",
    },
    {
        q: "Bagaimana jika cuaca buruk / hujan?",
        a: "Tour tetap berjalan dalam hujan ringan — justru suasananya makin dramatis! Untuk hujan lebat atau kondisi cuaca berbahaya, kami akan menghubungi Anda untuk reschedule tanpa biaya tambahan.",
    },
    {
        q: "Berapa kapasitas penumpang per jeep?",
        a: "Setiap jeep menampung maksimal 4 penumpang. Untuk grup besar, kami bisa arrange konvoi beberapa jeep sekaligus.",
    },
    {
        q: "Apakah bisa request sunrise tour?",
        a: "Tentu! Sunrise tour berangkat pukul 04:30 subuh. Kami bisa jemput di hotel area Jogja kota. Booking minimal H-1 untuk sunrise tour.",
    },
    {
        q: "Bagaimana cara booking dan pembayaran?",
        a: "Booking bisa via WhatsApp atau form di website ini. Pembayaran DP 50% via transfer bank, sisa dibayar saat hari H. Kami juga menerima pembayaran via QRIS dan e-wallet.",
    },
];

export default function FAQSection() {
    const [isVisible, setIsVisible] = useState(false);
    const [openIndex, setOpenIndex] = useState<number | null>(0);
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
            id="faq"
            className="section-padding bg-volcanic-900 relative"
        >
            <div className="max-w-3xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-lava-400 font-semibold text-sm uppercase tracking-[0.2em] mb-4 block">
                        FAQ
                    </span>
                    <h2 className="font-heading text-5xl sm:text-6xl lg:text-7xl text-white leading-tight">
                        PERTANYAAN
                        <span className="text-gradient-lava ml-3">UMUM</span>
                    </h2>
                </div>

                {/* Accordion */}
                <div className="space-y-4">
                    {faqs.map((faq, i) => (
                        <div
                            key={i}
                            className={`rounded-xl border overflow-hidden transition-all duration-700 ${openIndex === i
                                    ? "border-lava-500/30 bg-volcanic-800/60"
                                    : "border-volcanic-700 bg-volcanic-800/30"
                                } ${isVisible
                                    ? "opacity-100 translate-y-0"
                                    : "opacity-0 translate-y-8"
                                }`}
                            style={{ transitionDelay: `${i * 100}ms` }}
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="w-full flex items-center justify-between p-5 text-left"
                            >
                                <span
                                    className={`font-semibold pr-4 transition-colors ${openIndex === i ? "text-lava-400" : "text-white"
                                        }`}
                                >
                                    {faq.q}
                                </span>
                                <span
                                    className={`text-2xl flex-shrink-0 transition-transform duration-300 ${openIndex === i
                                            ? "rotate-45 text-lava-400"
                                            : "text-smoke-400"
                                        }`}
                                >
                                    +
                                </span>
                            </button>
                            <div
                                className={`overflow-hidden transition-all duration-500 ${openIndex === i ? "max-h-60 pb-5" : "max-h-0"
                                    }`}
                            >
                                <p className="px-5 text-smoke-400 leading-relaxed">{faq.a}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
