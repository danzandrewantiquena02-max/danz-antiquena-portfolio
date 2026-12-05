import React from "react";
import { getPortfolioData } from "@/lib/store";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { EngineeringLabSection } from "@/components/sections/engineering-lab-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { ServicesSection } from "@/components/sections/services-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ScrollRevealSection } from "@/components/ui/motion-primitives";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getPortfolioData();
  const publishedProjects = data.projects.filter((p) => p.published);
  const openSourceCount = publishedProjects.filter(
    (p) => p.status === "Completed · Open Source"
  ).length;
  const lguCount = publishedProjects.filter((p) => p.status === "Deployed (LGU)").length;

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: data.profile.fullName,
    jobTitle: data.profile.title,
    email: `mailto:${data.profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: data.profile.location,
    },
    sameAs: [data.profile.githubUrl, data.profile.linkedinUrl].filter(Boolean),
    alumniOf: data.education[0]?.institution,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <HeroSection
        profile={data.profile}
        openSourceCount={openSourceCount}
        lguCount={lguCount}
      />
      <ScrollRevealSection>
        <AboutSection
          about={data.about}
          profile={data.profile}
          education={data.education}
        />
      </ScrollRevealSection>
      <ScrollRevealSection>
        <EngineeringLabSection projects={publishedProjects} />
      </ScrollRevealSection>
      <ScrollRevealSection>
        <ProjectsSection projects={data.projects} />
      </ScrollRevealSection>
      <ScrollRevealSection>
        <SkillsSection skills={data.skills} projects={publishedProjects} />
      </ScrollRevealSection>
      <ScrollRevealSection>
        <ExperienceSection
          experience={data.experience}
          education={data.education}
          certifications={data.certifications}
          achievements={data.achievements}
          projects={publishedProjects}
          showCertifications={data.settings.showCertificationsSection}
          showAchievements={data.settings.showAchievementsSection}
        />
      </ScrollRevealSection>
      <ScrollRevealSection>
        <ServicesSection services={data.services} profile={data.profile} />
      </ScrollRevealSection>
      <ScrollRevealSection>
        <ContactSection profile={data.profile} />
      </ScrollRevealSection>
    </>
  );
}
