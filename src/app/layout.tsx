import type { Metadata } from 'next';
import { Barlow_Condensed, Rajdhani } from 'next/font/google';
import './globals.css';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-big-shoulders',
});

const rajdhani = Rajdhani({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-rajdhani',
});

export const metadata: Metadata = {
  title: 'F1 Arch',
  description: 'Cinematic motorsport scroll experience',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${barlowCondensed.variable} ${rajdhani.variable}`}>
      <body>{children}</body>
    </html>
  );
}
