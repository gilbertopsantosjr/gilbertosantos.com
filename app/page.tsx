import CommonProblems from '@/app/components/CommonProblems'
import ContactSection from '@/app/components/ContactSection'
import ContractYear from '@/app/components/ContractYear'
import MeasuringResults from '@/app/components/MeasuringResults'
import Method from '@/app/components/Method'
import PromptfySection from '@/app/components/PromptfySection'
import Safeguards from '@/app/components/Safeguards'
import ScrollStory from '@/app/components/ScrollStory'
import StoryChapters from '@/app/components/StoryChapters'
import TenxResults from '@/app/components/TenxResults'
import WorkDemo from '@/app/components/WorkDemo'
import { pageMetadata, SITE_URL } from '@/app/lib/metadata'

const description =
  'The method, software and training that help teams build and work much faster with AI. Consulting, software and training in one contract.'

export const metadata = pageMetadata({
  title: 'Gilberto Santos | Help your team do 10x more with AI',
  description,
  path: '/',
})

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Gilberto Santos',
  url: SITE_URL,
  image: `${SITE_URL}/images/site/og.jpg`,
  email: 'chat@gilbertosantos.com',
  description,
  address: { '@type': 'PostalAddress', addressLocality: 'Dublin', addressCountry: 'IE' },
  sameAs: ['https://linkedin.com/in/gilbertopsantosjr', 'https://github.com/gilbertopsantosjr'],
}

export default function HomePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ScrollStory>
        <StoryChapters />
      </ScrollStory>
      <WorkDemo />
      <Method />
      <TenxResults />
      <CommonProblems />
      <PromptfySection />
      <Safeguards />
      <ContractYear />
      <MeasuringResults />
      <ContactSection />
    </main>
  )
}
