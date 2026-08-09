import type { Metadata } from "next";
import { Playfair_Display } from 'next/font/google';
import CustomCursor from '@/components/CustomCursor';
import "./globals.css";

const playfair = Playfair_Display({ subsets: ['latin'], style: ['normal', 'italic'] });

export const metadata: Metadata = {
  title: "The Daily Build | Software, Consultancy & AI Video",
  description:
    "Premium agency for software development, websites, apps, consultancy, Meta ads, and AI-led UGC video production.",
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={playfair.className}>
      <body>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
