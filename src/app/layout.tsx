import type { Metadata } from "next";
import localFont from "next/font/local";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";


const inter = localFont({
  src: [
    {
      path: '../fonts/inter-v19-latin-regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/inter-v19-latin-700.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  display: 'swap', 
});

export const metadata: Metadata = {
  title: 'Jean Hidalgo | Full-Stack Developer Portfolio',
  description: "Portafolio profesional de desarrollo web | Professional web development portfolio showcasing projects with React, Next.js, Python, and Django.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body  className={`
          ${inter.className} 
        bg-background text-foreground
      `}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <Navbar />
            <main className="container mx-auto p-4 pt-20  mb-20">{children}</main>
            <Footer/>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}