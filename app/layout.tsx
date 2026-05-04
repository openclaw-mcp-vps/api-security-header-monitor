import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "API Security Header Monitor",
  description: "Monitor API security headers across all endpoints. Continuously scans for missing HSTS, CSP, X-Frame-Options and more."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="21a72d94-cc8a-44c1-aef6-fc4c85c7c528"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
