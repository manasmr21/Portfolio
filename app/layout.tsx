import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manas Manthan Rout — Full-stack developer",
  description:
    "Manas Manthan Rout — Full-stack developer building reliable interfaces, APIs and real-time systems.",
};

export const viewport: Viewport = { themeColor: "#f3f1eb" };

// Apply the saved palette before the browser paints the page.
const restoreTheme = `try {
  if (localStorage.getItem("mmr-theme") === "dark") {
    document.documentElement.classList.add("dark");
  }
} catch {}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
