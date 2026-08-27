import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Lyle Ladonga — Portfolio",
  description:
    "Information Systems graduate with hands-on experience in web development, database management, systems analysis, and UI/UX design.",
  keywords: [
    "Lyle Ladonga", "Portfolio", "Web Developer", "Information Systems",
    "Next.js", "UI/UX", "Philippines",
  ],
  authors: [{ name: "Lyle Ashley Monterola Ladonga" }],
  openGraph: {
    title: "Lyle Ladonga — Portfolio",
    description: "Information Systems graduate | Web Developer | UI/UX Designer",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${inter.className}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
