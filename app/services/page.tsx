import type { Metadata } from 'next'
import ServicesPageClient from '@/components/services/ServicesPageClient'

export const metadata: Metadata = {
  title: 'Our Services',
  description:
    'Explore ElanorAI\'s AI automation services — ecommerce, lead generation, customer support, CRM, email, WhatsApp, and more. Every system built for your business.',
}

export default function ServicesPage() {
  return <ServicesPageClient />
}
