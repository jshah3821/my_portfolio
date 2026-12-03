import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { getPortfolioData } from "@/lib/portfolio";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getPortfolioData();

  return {
    metadataBase: new URL(site.url),
    title: site.title,
    description: site.description,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      url: "/",
      title: site.title,
      description: site.description,
      siteName: site.title,
    },
    twitter: {
      card: "summary_large_image",
      title: site.title,
      description: site.description,
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { site } = await getPortfolioData();

  return (
    <html lang={site.locale} className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen animate-fade-in bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
