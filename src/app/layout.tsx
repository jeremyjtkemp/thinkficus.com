import type { Metadata } from 'next';
import { Cormorant } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const cormorant = Cormorant({ subsets: ['latin'], variable: '--font-cormorant' });

export const metadata: Metadata = {
  title: 'Ficus — Tech Consultancy',
  description:
    'Ficus helps ideas evolve into exceptional digital products through strategy, design, and development.',
  metadataBase: new URL('https://thinkficus.com'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${cormorant.variable} bg-ficus-sand text-ficus-ink antialiased`}
      >
        <div className="min-h-dvh flex flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}


