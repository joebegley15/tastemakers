import { Oswald, Rubik } from "next/font/google";
import { SITE_URL } from "./site";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--display",
  display: "swap",
});

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--text",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Tastemakers",
  description:
    "A live pitch competition in Austin. Three founders pitch to three investor judges in front of a live audience, with a comedian running the night.",
  openGraph: {
    title: "Tastemakers",
    description:
      "Founders face the world. But can they face a comedian and three investors? A live pitch competition in Austin.",
    url: SITE_URL,
    siteName: "Tastemakers",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tastemakers",
    description: "A live pitch competition in Austin, Texas.",
  },
};

export const viewport = {
  themeColor: "#0B1020",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${oswald.variable} ${rubik.variable}`}>
      <body>{children}</body>
    </html>
  );
}
