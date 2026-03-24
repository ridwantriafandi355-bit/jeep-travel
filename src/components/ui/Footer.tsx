export default function Footer() {
    const currentYear = new Date().getFullYear();

    const navLinks = [
        { label: "Home", href: "#home" },
        { label: "Tentang", href: "#about" },
        { label: "Paket", href: "#packages" },
        { label: "Galeri", href: "#gallery" },
        { label: "Testimoni", href: "#testimonials" },
        { label: "FAQ", href: "#faq" },
        { label: "Kontak", href: "#contact" },
    ];

    return (
        <footer className="bg-volcanic-950 border-t border-volcanic-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid md:grid-cols-3 gap-12">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-lg bg-gradient-lava flex items-center justify-center font-heading text-xl text-white">
                                M
                            </div>
                            <div>
                                <span className="font-heading text-2xl tracking-wider text-white">
                                    MERAPI
                                </span>
                                <span className="font-heading text-2xl tracking-wider text-lava-400 ml-1">
                                    JEEP
                                </span>
                            </div>
                        </div>
                        <p className="text-smoke-400 text-sm leading-relaxed mb-6">
                            Penyedia jasa tour jeep Gunung Merapi terpercaya sejak 2009.
                            Keamanan, kenyamanan, dan pengalaman tak terlupakan adalah
                            prioritas kami.
                        </p>
                        {/* Social Icons */}
                        <div className="flex gap-3">
                            {["Instagram", "Facebook", "YouTube", "TikTok"].map(
                                (social, i) => (
                                    <a
                                        key={i}
                                        href="#"
                                        className="w-10 h-10 rounded-lg bg-volcanic-800 border border-volcanic-700 flex items-center justify-center text-smoke-400 hover:text-lava-400 hover:border-lava-500/30 transition-all duration-300 text-xs font-bold"
                                    >
                                        {social[0]}
                                    </a>
                                )
                            )}
                        </div>
                    </div>

                    {/* Nav Links */}
                    <div>
                        <h4 className="font-heading text-xl text-white mb-6">NAVIGASI</h4>
                        <ul className="space-y-3">
                            {navLinks.map((link, i) => (
                                <li key={i}>
                                    <a
                                        href={link.href}
                                        className="text-smoke-400 hover:text-lava-400 transition-colors text-sm"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-heading text-xl text-white mb-6">KONTAK</h4>
                        <div className="space-y-4 text-sm">
                            <div>
                                <div className="text-smoke-400">Alamat</div>
                                <div className="text-smoke-200">
                                    Jl. Kaliurang KM 22, Sleman, Yogyakarta 55581
                                </div>
                            </div>
                            <div>
                                <div className="text-smoke-400">WhatsApp</div>
                                <div className="text-smoke-200">+62 812-XXXX-XXXX</div>
                            </div>
                            <div>
                                <div className="text-smoke-400">Email</div>
                                <div className="text-smoke-200">info@merapijeeptour.com</div>
                            </div>
                            <div>
                                <div className="text-smoke-400">Jam Operasional</div>
                                <div className="text-smoke-200">
                                    Setiap Hari, 04:00 - 18:00 WIB
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="border-t border-volcanic-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-smoke-400">
                        © {currentYear} Merapi Jeep Tour. All rights reserved.
                    </p>
                    <p className="text-xs text-volcanic-500">
                        Dibuat dengan 🔥 di Yogyakarta
                    </p>
                </div>
            </div>
        </footer>
    );
}
