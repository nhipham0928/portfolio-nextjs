import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Cinzel, Montserrat } from 'next/font/google';
import SiteShell from '@/components/SiteShell';
import './globals.css';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-cinzel',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Phạm Thị Yến Nhi - Personal Website',
    template: '%s | Nhi Pham',
  },
  description:
    'Portfolio của Phạm Thị Yến Nhi - Sinh viên Vật lý & Khoa học Máy tính, Calibration Engineer Intern tại Bosch.',
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" className={`${cinzel.variable} ${montserrat.variable}`}>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}