import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata = {
  title: "Simarpreet Singh | WellnessZ",
  description: "Founder & CEO of WellnessZ - Revolutionizing the wellness coaching industry.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body>
        <div className="bg-blob"></div>
        {children}
      </body>
    </html>
  );
}
