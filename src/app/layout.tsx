import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Simple Next.js Website with Footer",
  description: "Home, About and Contact pages with Tailwind CSS and Footer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans bg-gray-50 text-gray-800 flex flex-col min-h-screen">
        {/* Header */}
        <header className="bg-blue-600 text-white p-4">
          <nav className="flex gap-6 justify-center">
            <a href="/" className="hover:underline">Home</a>
            <a href="/about" className="hover:underline">About</a>
            <a href="/contact" className="hover:underline">Contact</a>
          </nav>
        </header>

        {/* Page Content */}
        <main className="p-6 flex justify-center flex-1">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-800 text-white text-center p-4">
          <p className="text-sm">
            © {new Date().getFullYear()} My Simple Website. All rights reserved.
          </p>
        </footer>
      </body>
    </html>
  );
}
