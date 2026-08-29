import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import styles from "./layout.module.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KTH IT Portal",
  description:
    "Self-service IT portal for KTH: browse services and submit IT support tickets.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <header className={styles.header}>
          <div className={styles.headerInner}>
            <Link href="/" className={styles.brand}>
              <span className={styles.brandMark}>KTH</span>
              <span className={styles.brandName}>IT Portal</span>
            </Link>
            <nav className={styles.nav}>
              <Link href="/">Services</Link>
              <Link href="/tickets">Support tickets</Link>
            </nav>
          </div>
        </header>
        <main className={styles.main}>{children}</main>
        <footer className={styles.footer}>
          <span>KTH Royal Institute of Technology &middot; IT Services</span>
        </footer>
      </body>
    </html>
  );
}
