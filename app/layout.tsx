import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HVAC Chicago | Heating & Cooling",
  description: "Residential and commercial HVAC services in Chicago. Repair, installation, maintenance.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="text-slate-900 antialiased">{children}</body>
    </html>
  );
}
