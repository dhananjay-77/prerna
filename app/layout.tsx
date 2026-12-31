import type { Metadata } from 'next';
import './globals.css';
import './theme.css';
import './images.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://prernafoundation.org'),
  title: {
    default: 'Prerna Foundation',
    template: '%s | Prerna Foundation',
  },
  description: 'Creating suitable change and meaningful difference.',
  openGraph: {
    type: 'website',
    siteName: 'Prerna Foundation',
    title: 'Prerna Foundation',
    description: 'Creating suitable change and meaningful difference.',
    images: [{ url: '/images/prerna-foundation-logo.webp', alt: 'Prerna Foundation logo' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prerna Foundation',
    description: 'Creating suitable change and meaningful difference.',
    images: ['/images/prerna-foundation-logo.webp'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
