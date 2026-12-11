import localFont from 'next/font/local';
import './globals.css';

const display = localFont({
  src: './fonts/SmoochSans.woff2',
  variable: '--font-display',
  weight: '100 900',
  display: 'swap',
});

const body = localFont({
  src: './fonts/SofiaSans.woff2',
  variable: '--font-body',
  weight: '100 900',
  display: 'swap',
});

export const metadata = {
  title: 'Yoga Seminyak Bali | Daily Yoga Classes & Trainings – Yoga 108 Bali',
  description:
    'Based in Seminyak, Yoga 108 Bali offers daily studio classes, yoga teacher training, workshops & retreats in Bali. Discover your yoga studio in Bali.',
};

export const viewport = {
  themeColor: '#224A35',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
