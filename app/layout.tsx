import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

export const metadata: Metadata = {
  title: "SaaS MVP",
  description: "Premium SaaS starter with Clerk authentication."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="fr">
        <body className="min-h-screen bg-black text-white">
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
