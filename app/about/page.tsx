import { AboutHero } from "@/components/about-hero"
import { BrandStory } from "@/components/brand-story"
import { CompanyStats } from "@/components/company-stats"
import { GraduateCompanies } from "@/components/graduate-companies"
import { TeamSection } from "@/components/team-section"
import { CompanyValues } from "@/components/company-values"
import { MissionVision } from "@/components/mission-vision"

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <AboutHero />
      <BrandStory />
      <CompanyStats />
      <GraduateCompanies />
      <TeamSection />
      <CompanyValues />
      <MissionVision />
    </main>
  )
}
