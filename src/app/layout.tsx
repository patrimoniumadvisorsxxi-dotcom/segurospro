import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/context/AuthContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SegurosPro - Plataforma para Agentes de Seguros",
  description: "La plataforma completa para agentes de seguros en México. Calculadoras, CRM, asistente IA y más.",
  keywords: ["Seguros", "Agentes de seguros", "México", "CRM", "Calculadoras de seguros", "Asesoría financiera"],
  authors: [{ name: "SegurosPro" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "SegurosPro - Plataforma para Agentes de Seguros",
    description: "La plataforma completa para agentes de seguros en México",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <AuthProvider>
          {children}
        </AuthProvider>
        <Toaster />
      </body>
    </html>
  );
}
