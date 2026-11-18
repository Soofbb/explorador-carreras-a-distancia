import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Explorador de carreras a distancia",
  description:
    "Explorá carreras universitarias de Argentina, filtrá por rubro, tipo, universidad y duración, y compará opciones.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="min-h-screen bg-fondo font-sans text-texto antialiased">
        {children}
      </body>
    </html>
  );
}
