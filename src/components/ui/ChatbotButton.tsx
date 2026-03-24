"use client";

import { useState } from "react";

export default function ChatbotButton() {
    const [open, setOpen] = useState(false);

    return (
        <>
            {/* Floating Button */}
            <button
                onClick={() => setOpen(!open)}
                className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-lava flex items-center justify-center shadow-lg hover:shadow-[0_0_30px_rgba(255,69,0,0.5)] transition-all duration-300 animate-glow-pulse group"
                aria-label="Open AI Assistant"
            >
                <span className="text-2xl group-hover:scale-110 transition-transform">
                    {open ? "✕" : "🤖"}
                </span>
            </button>

            {/* Chat Modal */}
            {open && (
                <div className="fixed bottom-24 right-6 z-50 w-[350px] rounded-2xl overflow-hidden glass-dark border border-volcanic-600 shadow-2xl animate-slide-up">
                    {/* Header */}
                    <div className="bg-gradient-lava p-4">
                        <h3 className="font-heading text-xl text-white">
                            🌋 MERAPI AI ASSISTANT
                        </h3>
                        <p className="text-white/80 text-xs">
                            Powered by Gemini AI
                        </p>
                    </div>

                    {/* Body */}
                    <div className="p-6 text-center">
                        <div className="w-16 h-16 rounded-full bg-volcanic-700 flex items-center justify-center mx-auto mb-4 text-3xl">
                            🤖
                        </div>
                        <h4 className="font-semibold text-white mb-2">Coming Soon!</h4>
                        <p className="text-sm text-smoke-400 leading-relaxed">
                            AI Assistant kami akan segera hadir untuk membantu Anda memilih
                            paket tour, menjawab pertanyaan, dan booking secara otomatis.
                        </p>
                        <div className="mt-6 p-3 rounded-xl bg-volcanic-800 border border-volcanic-700">
                            <p className="text-xs text-smoke-400">
                                💡 Sementara itu, hubungi kami via{" "}
                                <a
                                    href="https://wa.me/62812XXXXXXXX"
                                    className="text-lava-400 hover:underline"
                                >
                                    WhatsApp
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
