import { Box, CloudCog, CodeXml, Database, Smartphone, Sparkles } from "lucide-react";
import { cloudPlatforms } from "@/lib/services";
import { IconTile, SectionHeading } from "./ui";

const technologyAreas = [
  { title: "Frontend", icon: CodeXml, description: "Responsive interfaces for business applications and websites." },
  { title: "Backend", icon: Box, description: "Application logic, APIs and integrations selected for the project." },
  { title: "Mobile", icon: Smartphone, description: "Application platforms chosen around user, device and deployment needs." },
  { title: "AI & Generative AI", icon: Sparkles, description: "Language models and AI integrations selected for the task and data requirements." },
  { title: "Databases", icon: Database, description: "Data storage choices based on how applications use and protect information." },
  { title: "Cloud & DevOps", icon: CloudCog, description: "Deployment, monitoring and operations on supported cloud platforms.", platforms: cloudPlatforms.map(({ name }) => name) },
];

export function TechnologyStack() {
  return (
    <section aria-labelledby="technology-title" className="py-16 sm:py-24">
      <div className="container-qp">
        <SectionHeading eyebrow="OUR TECHNOLOGY EXPERTISE" title={<span id="technology-title">Powered by Modern Technologies</span>}
          lead="We leverage modern frameworks, cloud platforms and artificial intelligence technologies to build reliable digital solutions." />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {technologyAreas.map(({ title, icon: Icon, description, platforms }) => (
            <li key={title} className="card p-5">
              <IconTile><Icon aria-hidden className="size-5" /></IconTile>
              <h3 className="mt-4 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-text">{description}</p>
              {platforms && <p className="mt-3 text-sm font-semibold text-royal">{platforms.join(" · ")}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
