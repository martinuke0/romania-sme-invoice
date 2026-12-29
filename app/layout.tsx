import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SME Invoice RO | Facturi simple pentru IMM-uri",
  description: "Emite facturi rapid, fără complicații. Pentru PFA și firme mici din România.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body className="bg-gray-50">{children}</body>
    </html>
  );
}
