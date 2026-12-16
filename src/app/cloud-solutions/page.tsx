import { Check, Network, KeyRound, Activity, DatabaseBackup, Gauge, CloudUpload } from "lucide-react";
import { PageHero, Button, SectionHeading } from "@/components/ui";
import { CloudPlatformCard, CtaSection } from "@/components/sections";
import { Reveal } from "@/components/reveal";
import { cloudPlatforms, getService } from "@/lib/services";
import { consultationHref } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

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
  const cloud = getService("cloud-infrastructure-management")!;
  return (
    <>
      <PageHero
        crumbs={[{ label: "Cloud Solutions" }]}
        eyebrow="Cloud Solutions"
        title="One Technology Partner. Three Major Cloud Platforms."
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
            title={<span id="platforms-title">Platform-specific expertise, one consistent standard</span>}
            lead="For each platform we cover infrastructure, deployment, security and access, monitoring, backup and recovery, and ongoing optimization."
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

      <section aria-labelledby="lifecycle-title" className="relative overflow-hidden bg-navy py-20 text-white sm:py-28">
        <div aria-hidden className="grid-bg absolute inset-0 opacity-25" />
        <div aria-hidden className="absolute -right-40 -bottom-40 size-[520px] rounded-full bg-royal/40 blur-3xl" />
        <div className="container-qp relative">
          <p className="eyebrow border-white/15 bg-white/5 text-cyan">Cloud Lifecycle</p>
          <h2 id="lifecycle-title" className="mt-4 max-w-2xl text-[30px] leading-tight font-extrabold text-white sm:text-[40px]">
            Managed across the full lifecycle
          </h2>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {lifecycle.map(({ icon: Icon, title, text }) => (
              <li key={title} className="bg-navy p-7">
                <Icon aria-hidden className="size-6 text-cyan" strokeWidth={1.8} />
                <h3 className="mt-4 text-[18px] font-bold text-white">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/70">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="scope-title" className="py-16 sm:py-24">
        <div className="container-qp grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            align="left"
            eyebrow="Service Scope"
            title={<span id="scope-title">Everything covered by our cloud management service</span>}
            lead="Choose the areas you need now and add more as your environment grows."
          />
          <ul className="grid gap-3 sm:grid-cols-2">
            {cloud.capabilities.map((c) => (
              <li key={c} className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3.5 text-[15px] font-medium text-navy">
                <Check aria-hidden className="size-4 shrink-0 text-electric" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
