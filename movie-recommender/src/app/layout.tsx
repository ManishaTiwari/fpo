import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MovieRec - Discover Your Next Favorite Movie",
  description: "Get personalized movie recommendations based on your preferences and ratings",
  keywords: ["movies", "recommendations", "ratings", "cinema", "films"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-gray-900`}>
        {children}
      </body>
    </html>
  );
}
