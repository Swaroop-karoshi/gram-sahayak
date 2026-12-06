import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GramSahayak | ಗ್ರಾಮ ಸಹಾಯಕ್',
  description:
    'Every eligible family deserves to know its benefits. Free Kannada-first government scheme finder for Belagavi & Karnataka.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
