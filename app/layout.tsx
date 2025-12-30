import type { Metadata } from "next";
import { VT323 } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/lib/toast";

const vt323 = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-vt323",
});

export const metadata: Metadata = {
  title: "Tasking App",
  description: "A task management application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${vt323.variable} antialiased`}
        style={{ fontFamily: 'var(--font-vt323)' }}
      >
        {children}
        <ToastProvider />
      </body>
    </html>
  );
}
