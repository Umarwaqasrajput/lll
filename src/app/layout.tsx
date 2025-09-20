import "./globals.css";
import React from "react";

export const metadata = {
  title: "Royal Purple Project",
  description: "Purple + Pink Glow Stylish Project",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>
          <h1>🌸 ROYAL PROJECT 🌸</h1>
          <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/services">Services</a>
            <a href="/contact">Contact</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer>© 2025 Royal Project | Glow with Style ✨</footer>
      </body>
    </html>
  );
}
