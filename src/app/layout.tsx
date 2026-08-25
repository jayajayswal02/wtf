import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "WTF | Work Through Frustration | Student Mental Health Platform",
  description: "WTF is a modern mental health platform connecting educational institutions, students, and licensed therapists to process academic frustration into growth.",
  keywords: ["mental health", "student support", "school therapy", "work through frustration", "WTF platform"],
  authors: [{ name: "WTF Development Team" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={outfit.variable}>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
