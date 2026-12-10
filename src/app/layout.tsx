import type { Metadata } from "next";
import { Header } from "@/components/header";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://teagenkiel.com"),
  title: {
    default: "Teagen Kiel — Product-focused software engineer",
    template: "%s — Teagen Kiel",
  },
  description:
    "Product-focused software engineer. I sit with the people who'll use what I build and turn what I hear into software that ships.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-dvh">
        <Header />
        {children}
      </body>
    </html>
  );
}
