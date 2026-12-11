import type { Metadata } from 'next';
import { AboutPageContent } from '@/components/sections/about-page-content';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Background, education at Universitas Pignatelli Triputra, vocational experience, and homelab exploration.',
};

export default function AboutPage() {
  return <AboutPageContent />;
}
