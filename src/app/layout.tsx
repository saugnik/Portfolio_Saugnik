import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Saugnik Aich - Electrical Engineer & AI/ML Enthusiast",
  description: "Portfolio of Saugnik Aich - Electrical Engineering student specializing in AI/ML, Robotics, and Autonomous Systems",
  keywords: ["Saugnik Aich", "Electrical Engineer", "AI", "Machine Learning", "Robotics", "Portfolio"],
  authors: [{ name: "Saugnik Aich" }],
  openGraph: {
    title: "Saugnik Aich - Electrical Engineer & AI/ML Enthusiast",
    description: "Portfolio showcasing projects in AI/ML, Robotics, and Web Development",
    type: "website",
  },
};

import { SessionProvider as Providers } from "@/components/providers/SessionProvider";
import { LenisProvider } from "@/components/providers/LenisProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        <Providers>
          <LenisProvider>
            <Navbar />
            <main className="pt-16 min-h-screen bg-gray-50">
              {children}
            </main>
            <Footer />
          </LenisProvider>
        </Providers>
      </body>
    </html>
  );
}
