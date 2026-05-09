import type { Metadata } from 'next'
import ContactPageClient from '@/components/contact/ContactPageClient'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with ElanorAI. Book a free strategy call, send us a message, or chat on WhatsApp. We reply within 2 hours.',
}

export default function ContactPage() {
  return <ContactPageClient />
}
