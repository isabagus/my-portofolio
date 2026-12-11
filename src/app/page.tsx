import { HeroSection } from '@/components/sections/hero-section';
import { AboutEducationSection } from '@/components/sections/about-education-section';
import { CertificatesSection } from '@/components/sections/certificates-section';
import { FeaturedProjectsSection } from '@/components/sections/featured-projects-section';
import { SkillsSection } from '@/components/sections/skills-section';
import { ContactSection } from '@/components/sections/contact-section';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutEducationSection />
      <CertificatesSection />
      <FeaturedProjectsSection />
      <SkillsSection />
      <ContactSection />
    </>
  );
}
