"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { label: "Home", href: "#home" },
        { label: "Tentang", href: "#about" },
        { label: "Paket", href: "#packages" },
        { label: "Galeri", href: "#gallery" },
        { label: "Testimoni", href: "#testimonials" },
        { label: "FAQ", href: "#faq" },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled
                    ? "glass-dark border-b border-volcanic-700 py-3"
                    : "bg-transparent py-5"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                {/* Logo */}
                <a href="#home" className="flex items-center gap-3 group">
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
                        <p className="text-[10px] uppercase tracking-[0.3em] text-smoke-400 -mt-1">
                            Adventure Tours
                        </p>
                    </div>
                </a>

                {/* Desktop Nav */}
                <div className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium text-smoke-300 hover:text-lava-400 transition-colors duration-300 tracking-wide uppercase"
                        >
                            {link.label}
                        </a>
                    ))}
                    <a
                        href="#contact"
                        className="bg-gradient-lava text-white font-semibold text-sm px-6 py-2.5 rounded-lg hover:shadow-[0_0_25px_rgba(255,69,0,0.4)] transition-all duration-300 tracking-wide uppercase"
                    >
                        Book Now
                    </a>
                </div>

                {/* Mobile Hamburger */}
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="lg:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5"
                    aria-label="Toggle menu"
                >
                    <span
                        className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-2" : ""
                            }`}
                    />
                    <span
                        className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? "opacity-0" : ""
                            }`}
                    />
                    <span
                        className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""
                            }`}
                    />
                </button>
            </div>

            {/* Mobile Menu */}
            <div
                className={`lg:hidden absolute top-full left-0 w-full glass-dark border-t border-volcanic-700 transition-all duration-500 ${mobileOpen
                        ? "opacity-100 translate-y-0 pointer-events-auto"
                        : "opacity-0 -translate-y-4 pointer-events-none"
                    }`}
            >
                <div className="px-6 py-6 flex flex-col gap-4">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={() => setMobileOpen(false)}
                            className="text-lg font-medium text-smoke-200 hover:text-lava-400 transition-colors py-2 border-b border-volcanic-700"
                        >
                            {link.label}
                        </a>
                    ))}
                    <a
                        href="#contact"
                        onClick={() => setMobileOpen(false)}
                        className="bg-gradient-lava text-white font-bold text-center py-3 rounded-lg mt-2 tracking-wide uppercase"
                    >
                        Book Now
                    </a>
                </div>
            </div>
        </nav>
    );
}
