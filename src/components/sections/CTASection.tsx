"use client";

import { useEffect, useRef, useState } from "react";

export default function CTASection() {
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
            id="contact"
            className="relative py-20 sm:py-28 overflow-hidden"
        >
            {/* Background */}
            <div className="absolute inset-0">
                <img
                    src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=80"
                    alt="Merapi volcanic landscape"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-volcanic-950/85" />
                <div className="absolute inset-0 bg-gradient-to-t from-volcanic-950 via-transparent to-volcanic-950/50" />
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
                    {/* Left: CTA Text */}
                    <div
                        className={`transition-all duration-1000 ${isVisible
                                ? "opacity-100 translate-y-0"
                                : "opacity-0 translate-y-12"
                            }`}
                    >
                        <span className="text-lava-400 font-semibold text-sm uppercase tracking-[0.2em] mb-4 block">
                            Siap Berpetualang?
                        </span>
                        <h2 className="font-heading text-5xl sm:text-6xl lg:text-7xl text-white leading-tight mb-6">
                            TAKLUKKAN
                            <br />
                            <span className="text-gradient-lava">MERAPI</span>
                        </h2>
                        <p className="text-smoke-300 text-lg leading-relaxed mb-8">
                            Jangan tunda lagi! Hubungi kami sekarang untuk booking slot tour
                            kamu. Slot terbatas, terutama untuk sunrise tour di weekend dan
                            tanggal merah.
                        </p>

                        {/* Contact info */}
                        <div className="space-y-4 mb-8">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-lava-500/10 border border-lava-500/20 flex items-center justify-center text-xl">
                                    📍
                                </div>
                                <div>
                                    <div className="text-sm text-smoke-400">Lokasi</div>
                                    <div className="text-white">
                                        Jl. Kaliurang KM 22, Sleman, Yogyakarta
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-lava-500/10 border border-lava-500/20 flex items-center justify-center text-xl">
                                    📞
                                </div>
                                <div>
                                    <div className="text-sm text-smoke-400">WhatsApp</div>
                                    <div className="text-white">+62 812-XXXX-XXXX</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-lava-500/10 border border-lava-500/20 flex items-center justify-center text-xl">
                                    ✉️
                                </div>
                                <div>
                                    <div className="text-sm text-smoke-400">Email</div>
                                    <div className="text-white">info@merapijeeptour.com</div>
                                </div>
                            </div>
                        </div>

                        {/* WhatsApp CTA */}
                        <a
                            href="https://wa.me/62812XXXXXXXX?text=Halo,%20saya%20ingin%20booking%20tour%20Merapi"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 bg-[#25D366] text-white font-bold px-8 py-4 rounded-xl hover:bg-[#1ebe5b] transition-all duration-300"
                        >
                            <svg
                                className="w-6 h-6"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                            Chat via WhatsApp
                        </a>
                    </div>

                    {/* Right: Contact Form */}
                    <div
                        className={`transition-all duration-1000 delay-300 ${isVisible
                                ? "opacity-100 translate-y-0"
                                : "opacity-0 translate-y-12"
                            }`}
                    >
                        <form
                            className="glass-dark border border-volcanic-600 rounded-2xl p-8 space-y-5"
                            onSubmit={(e) => e.preventDefault()}
                        >
                            <h3 className="font-heading text-2xl text-white mb-2">
                                FORM BOOKING
                            </h3>
                            <p className="text-sm text-smoke-400 mb-6">
                                Isi form di bawah dan kami akan menghubungi Anda segera.
                            </p>

                            <div>
                                <label className="text-sm text-smoke-300 mb-1 block">
                                    Nama Lengkap
                                </label>
                                <input
                                    type="text"
                                    placeholder="Masukkan nama Anda"
                                    className="w-full bg-volcanic-800 border border-volcanic-600 rounded-xl px-4 py-3 text-white placeholder-volcanic-400 focus:border-lava-500/50 focus:outline-none focus:ring-1 focus:ring-lava-500/30 transition-all"
                                />
                            </div>

                            <div>
                                <label className="text-sm text-smoke-300 mb-1 block">
                                    No. WhatsApp
                                </label>
                                <input
                                    type="tel"
                                    placeholder="+62 8xx-xxxx-xxxx"
                                    className="w-full bg-volcanic-800 border border-volcanic-600 rounded-xl px-4 py-3 text-white placeholder-volcanic-400 focus:border-lava-500/50 focus:outline-none focus:ring-1 focus:ring-lava-500/30 transition-all"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm text-smoke-300 mb-1 block">
                                        Tanggal Tour
                                    </label>
                                    <input
                                        type="date"
                                        className="w-full bg-volcanic-800 border border-volcanic-600 rounded-xl px-4 py-3 text-white focus:border-lava-500/50 focus:outline-none focus:ring-1 focus:ring-lava-500/30 transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm text-smoke-300 mb-1 block">
                                        Jumlah Orang
                                    </label>
                                    <select className="w-full bg-volcanic-800 border border-volcanic-600 rounded-xl px-4 py-3 text-white focus:border-lava-500/50 focus:outline-none focus:ring-1 focus:ring-lava-500/30 transition-all">
                                        <option value="">Pilih</option>
                                        <option value="1-2">1-2 orang</option>
                                        <option value="3-4">3-4 orang</option>
                                        <option value="5-8">5-8 orang (2 jeep)</option>
                                        <option value="9+">9+ orang (grup)</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="text-sm text-smoke-300 mb-1 block">
                                    Pilih Paket
                                </label>
                                <select className="w-full bg-volcanic-800 border border-volcanic-600 rounded-xl px-4 py-3 text-white focus:border-lava-500/50 focus:outline-none focus:ring-1 focus:ring-lava-500/30 transition-all">
                                    <option value="">Pilih paket tour</option>
                                    <option value="sunrise">
                                        Sunrise Explorer - Rp 350.000
                                    </option>
                                    <option value="lava">
                                        Lava Trail Adventure - Rp 600.000
                                    </option>
                                    <option value="ultimate">
                                        Ultimate Expedition - Rp 1.200.000
                                    </option>
                                </select>
                            </div>

                            <div>
                                <label className="text-sm text-smoke-300 mb-1 block">
                                    Pesan Tambahan{" "}
                                    <span className="text-volcanic-400">(opsional)</span>
                                </label>
                                <textarea
                                    rows={3}
                                    placeholder="Ada request khusus?"
                                    className="w-full bg-volcanic-800 border border-volcanic-600 rounded-xl px-4 py-3 text-white placeholder-volcanic-400 focus:border-lava-500/50 focus:outline-none focus:ring-1 focus:ring-lava-500/30 transition-all resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-gradient-lava text-white font-bold py-4 rounded-xl hover:shadow-[0_0_30px_rgba(255,69,0,0.4)] transition-all duration-300 text-lg tracking-wide uppercase"
                            >
                                Kirim Booking →
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
