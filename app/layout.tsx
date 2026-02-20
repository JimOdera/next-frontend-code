import type { Metadata } from "next";
import { Lato } from "next/font/google";
import "./globals.css";
import LayoutShell from "@/components/LayoutShell";
import { StatusProvider } from "@/contexts/StatusContext";

const lato = Lato({
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
  variable: "--font-lato",
});

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Admin Dashboard Layout",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${lato.variable} antialiased`}>
        <StatusProvider>
          <LayoutShell>{children}</LayoutShell>
        </StatusProvider>
      </body>
    </html>
  );
}
