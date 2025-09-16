import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@sendbird/uikit-react/dist/index.css";
import "../styles/sendbird-override.css";
import "../styles/text-contrast.css";
import "./globals.css";
import GlobalSendbirdProvider from "../components/GlobalSendbirdProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: false, // Only preload when actually used
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false, // Only preload when actually used
});

export const metadata: Metadata = {
  title: "Sendbird Messaging App",
  description: "Real-time messaging application powered by Sendbird",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <GlobalSendbirdProvider>
          {children}
        </GlobalSendbirdProvider>
      </body>
    </html>
  );
}
