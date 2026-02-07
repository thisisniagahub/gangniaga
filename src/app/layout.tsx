import type { Metadata } from "next";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/jetbrains-mono/400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "GANGNIAGA - Geng Bisnes AI Malaysia",
  description: "Build Your Empire. AI-powered business ecosystem for Malaysian entrepreneurs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gang-midnight selection:bg-gang-cyan/30">
        {children}
      </body>
    </html>
  );
}
