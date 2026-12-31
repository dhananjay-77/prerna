import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact us',
  description: 'Contact Prerna Foundation to volunteer, partner, contribute or learn more about our work.',
  alternates: { canonical: '/contact/' },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
