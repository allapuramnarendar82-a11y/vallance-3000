import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VALLANCE | 3000+ Autonomous Civilization Commerce OS",
  description: "Next-Gen Tri-Fleet Neural Commerce Operating System",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#020306] text-white antialiased selection:bg-emerald-400 selection:text-black">
        {children}
      </body>
    </html>
  );
}
