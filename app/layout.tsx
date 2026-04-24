import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TriStar Group of Banana Companies | A Member of the JVA Group",
  description:
    "TriStar Group is the banana production and exporting arm of the JVA Group based in Davao, Philippines. Premium Cavendish bananas for global export markets.",
  keywords: [
    "banana export",
    "Davao bananas",
    "JVA Group",
    "TriStar bananas",
    "Philippine banana export",
    "Cavendish banana",
    "agricultural Philippines",
  ],
  openGraph: {
    title: "TriStar Group of Banana Companies",
    description:
      "Premium banana production and export from Davao, Philippines. A member of the JVA Group.",
    type: "website",
    locale: "en_PH",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
