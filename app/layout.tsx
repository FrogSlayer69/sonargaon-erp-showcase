import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sonargaon University | Campus Portal",
  description: "A modern academic portal for students, faculty, and campus teams.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

