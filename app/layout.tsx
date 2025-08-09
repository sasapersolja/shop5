import "./globals.css";
import React from "react";

export const metadata = {
  title: "Professional Website + Shop",
  description: "Modern site with Stripe Checkout",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
