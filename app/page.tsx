import type { Metadata } from 'next'
import HeroSection from '@/components/home/HeroSection'
import AboutSection from '@/components/home/AboutSection'
import ServicesSection from '@/components/home/ServicesSection'
import WorkflowSection from '@/components/home/WorkflowSection'
import CaseStudiesSection from '@/components/home/CaseStudiesSection'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import FAQSection from '@/components/home/FAQSection'

export const metadata: Metadata = {
  title: { absolute: 'ElanorAI | AI Automation Agency' },
  description:
    'ElanorAI builds custom AI automation systems for businesses — from ecommerce and lead generation to customer support and CRM workflows. Save time, scale revenue, and automate operations.',
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WorkflowSection />
      <CaseStudiesSection />
      <TestimonialsSection />
      <FAQSection />
    </>
  )
}
