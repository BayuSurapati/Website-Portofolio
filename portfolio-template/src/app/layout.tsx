import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { portfolioData } from "@/data/portfolioData";

// Metadata SEO diambil dari `portfolioData.ts` (bahasa default: Indonesia).
export const metadata: Metadata = {
  title: portfolioData.id.meta.title,
  description: portfolioData.id.meta.description,
};

export const viewport: Viewport = {
  themeColor: "#fff6e5",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
