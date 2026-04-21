import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/site.config";

const inter = Inter({ 
  subsets: ["latin", "greek"],
  variable: '--font-sans',
});

const playfair = Playfair_Display({ 
  subsets: ["latin", "greek"],
  variable: '--font-serif',
});

export const metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
};

export default function RootLayout({ children }) {
  const isClassic = siteConfig.theme.typography === "classic";
  const isOrganic = siteConfig.theme.style === "organic";
  const { colors } = siteConfig.theme;

  // Dynamic CSS variables injection
  const dynamicStyles = {
    '--primary': colors.primary,
    '--primary-foreground': colors.primaryForeground,
    '--secondary': colors.secondary,
    '--accent': colors.accent,
    '--background': colors.background,
    '--foreground': colors.foreground,
  };

  return (
    <html lang="el">
      <body 
        className={`${inter.variable} ${playfair.variable} ${isClassic ? 'font-serif' : 'font-sans'} ${isOrganic ? 'style-organic' : 'style-tech'}`}
        style={dynamicStyles}
      >
        {children}
      </body>
    </html>
  );
}
