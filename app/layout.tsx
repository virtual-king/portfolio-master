import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Schema, entities, host, routes } from "./seo";
import { Tracker } from "@/components/Tracker";
const inter = Inter({ subsets: ["latin"], display: "swap" });
export const metadata = { metadataBase: new URL(host) };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Schema items={entities} />
        <Navbar routes={routes} />
        <main id="main">{children}</main>
        <Footer />
        <Tracker />
      </body>
    </html>
  );
}
