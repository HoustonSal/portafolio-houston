import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteShell } from "@/components/SiteShell";
import { profile } from "@/content/portfolio";
import "./globals.css";

const display = localFont({
  src: [
    { path: "../node_modules/@fontsource/fraunces/files/fraunces-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../node_modules/@fontsource/fraunces/files/fraunces-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../node_modules/@fontsource/fraunces/files/fraunces-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../node_modules/@fontsource/fraunces/files/fraunces-latin-500-italic.woff2", weight: "500", style: "italic" },
    { path: "../node_modules/@fontsource/fraunces/files/fraunces-latin-600-italic.woff2", weight: "600", style: "italic" },
    { path: "../node_modules/@fontsource/fraunces/files/fraunces-latin-700-italic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
});

const body = localFont({
  src: [
    { path: "../node_modules/@fontsource/outfit/files/outfit-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../node_modules/@fontsource/outfit/files/outfit-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../node_modules/@fontsource/outfit/files/outfit-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-body",
  display: "swap",
});

const mono = localFont({
  src: [
    { path: "../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${profile.name} · ${profile.role}`,
    template: `%s · ${profile.name}`,
  },
  description: profile.lede,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} ${mono.variable}`}>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
