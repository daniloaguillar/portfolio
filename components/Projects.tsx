"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { siteProjects, brandingProjects, type ProjectData } from "@/lib/projects";
import Creatives from "@/components/Creatives";

function ProjectCard({
  project,
  featured,
  isBranding,
}: {
  project: ProjectData;
  featured: boolean;
  isBranding?: boolean;
}) {
  const { locale } = useLanguage();
  const ratio = isBranding
    ? featured
      ? "aspect-square md:aspect-[1903/909]"
      : "aspect-square md:aspect-[15/11]"
    : "aspect-[9/16] md:aspect-[1903/909]";

  return (
    <Link
      href={`/projetos/${project.key}`}
      className={`group block min-w-0 rounded-xl ${featured ? "col-span-1 md:col-span-2" : ""}`}
    >
      <div className={`relative overflow-hidden rounded-xl bg-nearblack ${ratio}`}>
        {project.image ? (
          <>
            <img
              src={project.imageMobile ?? project.image}
              alt=""
              className="md:hidden absolute inset-0 w-full h-full object-cover object-top"
            />
            <img
              src={project.image}
              alt=""
              className="hidden md:block absolute inset-0 w-full h-full object-cover"
            />
          </>
        ) : (
          <div className="absolute inset-0 bg-offwhite" />
        )}
        <div className="absolute inset-0 bg-offwhite/0 transition-colors duration-300 group-hover:bg-offwhite/10" />
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3
          className={`font-display font-light text-offwhite leading-tight decoration-accent underline-offset-[6px] decoration-1 group-hover:underline ${
            featured ? "text-3xl md:text-4xl" : "text-xl md:text-2xl"
          }`}
        >
          {project.name}
        </h3>
        <p className="shrink-0 text-sm font-sans text-offwhite/65">
          {isBranding ? project.year : `${project.type[locale]}, ${project.year}`}
        </p>
      </div>
    </Link>
  );
}

function GroupHeading({ children }: { children: string }) {
  return (
    <h3 className="font-display text-2xl md:text-3xl font-light text-offwhite mb-8 md:mb-10">
      {children}
    </h3>
  );
}

export default function Projects() {
  const { t } = useLanguage();
  const featured = siteProjects[0];
  const restSites = siteProjects.slice(1);
  const featuredBranding = brandingProjects.find((p) => p.featured);
  const restBranding = brandingProjects.filter((p) => !p.featured);

  return (
    <section id="projetos" className="py-24 md:py-36 bg-black scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <h2 className="font-display text-5xl md:text-7xl font-light text-offwhite leading-tight mb-16 md:mb-24">
          {t.projects.sectionTitle}
        </h2>

        <GroupHeading>{t.projects.sectionSites}</GroupHeading>
        <div className="grid grid-cols-1 md:grid-cols-[repeat(2,minmax(0,1fr))] gap-x-4 gap-y-12 md:gap-y-16 mb-24 md:mb-32">
          <ProjectCard project={featured} featured />
          {restSites.map((p) => (
            <ProjectCard key={p.id} project={p} featured={false} />
          ))}
        </div>

        <GroupHeading>{t.projects.sectionBranding}</GroupHeading>
        <div className="flex flex-col gap-12 md:gap-16">
          {featuredBranding && <ProjectCard project={featuredBranding} featured isBranding />}
          <div className="grid grid-cols-1 md:grid-cols-[repeat(3,minmax(0,1fr))] gap-x-4 gap-y-12">
            {restBranding.map((p) => (
              <ProjectCard key={p.id} project={p} featured={false} isBranding />
            ))}
          </div>
        </div>

        <Creatives />
      </div>
    </section>
  );
}
