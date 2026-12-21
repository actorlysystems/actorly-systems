import type { Metadata } from 'next';
import { ContactView } from '@/components/sections/ContactView';

export const metadata: Metadata = {
  title: 'Contact — Actorly Systems',
  description:
    'Start a project conversation with Actorly Systems. Reach out via our project enquiry form, email, phone, or WhatsApp.',
};

export default function ContactPage() {
  return <ContactView />;
}
