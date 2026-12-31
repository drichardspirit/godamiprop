import type { Metadata } from "next";
import "@fontsource-variable/inter/index.css";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Godami Properties | Abuja",
    template: "%s | Godami Properties",
  },
  description:
    "Explore land for sale and residential and commercial property sales and rentals in Abuja with Godami Properties.",
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG">
      <body>{children}</body>
    </html>
  );
}
import "./site.css";
