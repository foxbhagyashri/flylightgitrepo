import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Apexa - Business Consulting & Financial Solutions",
  description:
    "Apexa helps you convert your data into a strategic asset and get top-notch business insights and consulting solutions.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-white text-[#3e4073] font-sans transition-colors duration-300 dark:bg-[#0b0c39] dark:text-[#cbd5e1]">
        {children}
      </body>
    </html>
  );
}
