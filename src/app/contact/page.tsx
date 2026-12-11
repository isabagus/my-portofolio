import type { Metadata } from 'next';
import { ContactPageContent } from '@/components/sections/contact-page-content';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact channels, resume access, and internship inquiry form.',
};

export const dynamic = 'force-dynamic';

export default function ContactPage() {
  const emailConfigured = Boolean(
    process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL && process.env.CONTACT_TO_EMAIL
  );

  return <ContactPageContent emailConfigured={emailConfigured} />;
}
