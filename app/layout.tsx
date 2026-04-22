import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Jordi Visser | Economics & Data Science",
  description:
    "Portfolio of Jordi Visser — Economics student at Northeastern University with a passion for quantitative analysis, markets, and data science.",
  openGraph: {
    title: "Jordi Visser | Portfolio",
    description: "Economics & Data Science portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
