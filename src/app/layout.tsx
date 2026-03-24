import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import ChatbotButton from "@/components/ui/ChatbotButton";

export const metadata: Metadata = {
  title: "Merapi Jeep Tour Jogja — Conquer The Volcano | Adventure Tours",
  description:
    "Experience the ultimate Merapi volcano adventure with our professional jeep tours. Explore lava fields, witness stunning sunrise views, and discover the raw power of Mount Merapi. Book your adventure today!",
  keywords: [
    "Merapi Jeep Tour",
    "Jogja Adventure",
    "Mount Merapi",
    "Volcano Tour",
    "Yogyakarta Tours",
    "Lava Tour Merapi",
    "Jeep Adventure Jogja",
  ],
  openGraph: {
    title: "Merapi Jeep Tour Jogja — Conquer The Volcano",
    description:
      "Experience the ultimate Merapi volcano adventure. Professional jeep tours through lava fields and volcanic landscapes.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <Navbar />
        {children}
        <Footer />
        <ChatbotButton />
      </body>
    </html>
  );
}
