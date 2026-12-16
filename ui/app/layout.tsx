import type { Metadata } from "next";
import { areal, mono } from "./components/portfolio/font-faces";
import "./globals.css";

export const metadata: Metadata = {
  title: "George Garzon Portfolio",
  description: "George Garzon builds web, mobile, and AI products. Selected work, independent apps, and notes on making software.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem('portfolio-theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;document.documentElement.classList.toggle('dark',t==='dark')}}catch(e){}` }} /></head>
      <body
        className={`${areal.variable} ${mono.variable} min-h-screen bg-background font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
