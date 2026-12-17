import { Network, KeyRound, Activity, DatabaseBackup, Gauge, CloudUpload } from "lucide-react";
import { PageHero, Button, SectionHeading, HeroImage } from "@/components/ui";
import { CloudPlatformCard, CtaSection } from "@/components/sections";
import { Reveal } from "@/components/reveal";
import { cloudPlatforms } from "@/lib/services";
import { consultationHref } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { InfraShowcase } from "@/components/showcase";

export const metadata = pageMetadata({
  title: "Cloud Solutions: AWS, Google Cloud & Microsoft Azure",
  description:
    "Independent cloud infrastructure management for AWS, Google Cloud Platform and Microsoft Azure: deployment, IAM, monitoring, backup and recovery, and cost optimization.",
  path: "/cloud-solutions",
});

const lifecycle = [
  { icon: CloudUpload, title: "Migrate & deploy", text: "Move workloads into the cloud, or between providers, with a planned cut-over." },
  { icon: Network, title: "Configure", text: "Networks, compute and storage set up to a documented, repeatable standard." },
  { icon: KeyRound, title: "Secure", text: "Identity, roles and network rules configured on least-privilege principles." },
  { icon: Activity, title: "Monitor", text: "Health, performance and availability alerts routed to the people who act on them." },
  { icon: DatabaseBackup, title: "Protect", text: "Backup policies and disaster recovery plans that are tested, not assumed." },
  { icon: Gauge, title: "Optimize", text: "Regular reviews of sizing and spend, with clear recommendations." },
];

export default function CloudSolutionsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Cloud Solutions" }]}
        visual={<HeroImage src="/images/photos/cloud.jpg" alt="Network cables connected to servers in a data centre" priority />}
        title="One technology partner. Three major cloud platforms."
        lead="We deploy and operate cloud environments for software applications, AI workloads and business systems on AWS, Google Cloud and Microsoft Azure. Our scope includes scalable deployment, secure access, monitoring and ongoing optimization."
      >
        <Button href={consultationHref} size="lg" arrow>
          Request a Cloud Consultation
        </Button>
        <Button href="#platforms" variant="secondary" size="lg">
          View Platforms
        </Button>
      </PageHero>

      <section id="platforms" aria-labelledby="platforms-title" className="py-16 sm:py-24">
        <div className="container-qp">
          <SectionHeading
            eyebrow="Platforms"
            title={<span id="platforms-title">What we manage on each platform</span>}
          />
          <ul className="mt-14 grid gap-6 lg:grid-cols-3">
            {cloudPlatforms.map((p, i) => (
              <li key={p.id}>
                <Reveal delay={i * 90} className="h-full">
                  <CloudPlatformCard platform={p} />
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-10 max-w-3xl text-center text-[13.5px] text-slate-text">
            QuantumPath provides independent management services for these platforms and does not claim an official
            partner status with Amazon, Google or Microsoft. AWS, Google Cloud and Microsoft Azure are trademarks of
            their respective owners.
          </p>
        </div>
      </section>

      <div className="border-t border-line">
        <InfraShowcase />
      </div>

      <section aria-labelledby="lifecycle-title" className="relative overflow-hidden bg-navy py-20 text-white sm:py-28">
        <div aria-hidden className="grid-bg absolute inset-0 opacity-25" />
        <div aria-hidden className="absolute -right-40 -bottom-40 size-[520px] rounded-full bg-royal/40 blur-3xl" />
        <div className="container-qp relative">
          <p className="eyebrow text-cyan">Cloud lifecycle</p>
          <h2 id="lifecycle-title" className="mt-4 max-w-2xl text-[30px] leading-tight font-extrabold text-white sm:text-[40px]">
            The same six-stage standard on every platform
          </h2>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {lifecycle.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="bg-navy">
                <Reveal delay={i * 80} from="zoom" className="group h-full p-7 transition-colors duration-300 hover:bg-white/[0.04]">
                  <Icon aria-hidden className="size-6 text-cyan transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.8} />
                  <h3 className="mt-4 text-[18px] font-bold text-white">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/70">{text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaSection
        title="Want a second opinion on your cloud setup?"
        lead="Share what you run today and what worries you about it. We will point out the quick wins and the risks worth fixing first."
        primary={{ label: "Request a Cloud Consultation", href: consultationHref }}
        secondary={null}
      />
    </>
  );
}
