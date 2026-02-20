import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    default: 'Video Studio — Manage Your Video Library',
    template: '%s | Video Studio',
  },
  description:
    'A responsive dashboard for managing, publishing, and organising your video content library.',
  keywords: ['video', 'dashboard', 'studio', 'content management'],
  authors: [{ name: 'Video Studio' }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    title: 'Video Studio',
    description: 'Manage your video content library with ease.',
    siteName: 'Video Studio',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body suppressHydrationWarning className="antialiased">
        {children}
      </body>
    </html>
  );
}
