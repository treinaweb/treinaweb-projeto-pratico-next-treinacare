import type { Metadata } from "next";
import { Syne } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import SessionProvider from "@/components/providers/SessionProvider";

const syne = Syne({
  subsets: ["latin"],
  weight: ['400', '500', '600', '700', '800']
});

export const metadata: Metadata = {
  title: "TreinaCare",
  description: "Encontre o médico ideal para você",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${syne.className} antialiased`}
      >
        <SessionProvider>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
         {children}
         <Footer />
        </div>
        </SessionProvider>
      </body>
    </html>
  );
}
