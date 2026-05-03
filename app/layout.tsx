import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Review Response Generator | Reply to Google & Yelp Reviews Instantly",
  description: "Generate personalized, professional responses to Google and Yelp reviews in seconds. Built for local business owners and marketing agencies."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="11dc33ad-244a-4a68-b840-8188145bab99"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
