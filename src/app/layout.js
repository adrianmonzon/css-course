import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata = {
  title: "desarrolloFront — Plataforma Educativa",
  description:
    "Plataforma educativa de desarrollo web: HTML, CSS, JavaScript, Vue, React, Backend y Desarrollo Web Responsive",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
        <Sidebar />
        <main className="lg:ml-72 min-h-screen">
          <div className="mx-auto max-w-4xl px-6 py-12 lg:px-8">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
