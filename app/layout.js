import { Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
});

export const metadata = {
  title: "Shinta — Birthday Book",
  description:
    "A romantic digital scrapbook — a special birthday gift for turning 19.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${cormorant.variable} h-full`}>
      <head>
        <link
          rel="preload"
          href="/book-pages/01-cover.png"
          as="image"
          fetchPriority="high"
        />
        <link
          rel="preload"
          href="/book-pages/02-opening.png"
          as="image"
        />
      </head>
      <body className="min-h-full overflow-x-hidden antialiased">{children}</body>
    </html>
  );
}
