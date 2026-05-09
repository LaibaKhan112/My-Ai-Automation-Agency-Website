import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getServiceBySlug, getAllServices } from '@/lib/services-data'
import ServicePageClient from '@/components/services/ServicePageClient'

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getAllServices().map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) return {}
  return {
    title: `${service.title} | ElanorAI`,
    description: service.shortDescription,
    openGraph: {
      title: `${service.title} | ElanorAI`,
      description: service.shortDescription,
      type: 'website',
    },
  }
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) notFound()
  return <ServicePageClient service={service} />
}
