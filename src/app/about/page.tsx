import { Compass, Handshake, ShieldCheck, Lightbulb } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/ui";
import { CtaSection } from "@/components/sections";
import { FocusAreas } from "@/components/focus-areas";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Learn how QuantumPath Digital Solutions develops custom software and Generative AI applications and manages cloud infrastructure, cybersecurity and IT.",
  path: "/about",
});

const principles = [
  { icon: Compass, title: "Business first", text: "Technology decisions start from your objectives and operational requirements." },
  { icon: ShieldCheck, title: "Security by default", text: "Secure configuration is part of every setup, change and maintenance task." },
  { icon: Lightbulb, title: "Modern engineering", text: "Professional platforms and AI-assisted workflows that improve how we deliver." },
  { icon: Handshake, title: "Long-term partnership", text: "Ongoing support and improvement within a clearly agreed scope." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About Us" }]}
        eyebrow="About QuantumPath"
        title="Technology That Moves Your Business Forward"
        lead={site.tagline}
      />

      <section aria-labelledby="story-title" className="py-16 sm:py-24">
        <div className="container-qp grid items-start gap-14 lg:grid-cols-2">
          <div>
            <h2 id="story-title" className="text-[28px] leading-tight font-extrabold sm:text-[36px]">
              Who we are
            </h2>
            <div className="mt-6 space-y-5 text-[17px] leading-relaxed text-slate-text">
              <p>QuantumPath Digital Solutions is a technology-driven company focused on delivering innovative software, artificial intelligence and digital infrastructure solutions that help businesses thrive in an evolving digital world.</p>
              <p>We specialize in custom web applications, mobile application development, Generative AI-powered software, business automation, cloud infrastructure management, cybersecurity and managed IT services.</p>
              <p>Our approach combines modern software engineering, intelligent automation and business-focused strategies to transform ideas into practical, scalable and reliable digital solutions.</p>
              <p>From developing a new software product to managing critical technology infrastructure, we work with businesses throughout their digital transformation journey.</p>
            </div>
          </div>
          <FocusAreas />
        </div>
      </section>

      <section aria-labelledby="principles-title" className="border-y border-line bg-mist py-16 sm:py-24">
        <div className="container-qp">
          <SectionHeading
            eyebrow="How We Operate"
            title={<span id="principles-title">The principles behind our work</span>}
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map(({ icon: Icon, title, text }) => (
              <li key={title} className="card p-7">
                <Icon aria-hidden className="size-6 text-royal" strokeWidth={1.8} />
                <h3 className="mt-4 text-[17.5px] font-bold">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-text">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="Mission and vision" className="py-16 sm:py-24">
        <div className="container-qp grid gap-5 md:grid-cols-2">
          <article className="card border-t-4 border-t-royal p-7">
            <h2 className="text-2xl font-extrabold">Our Mission</h2>
            <p className="mt-4 leading-relaxed text-slate-text">To empower businesses through innovative software development, artificial intelligence and reliable technology solutions that improve efficiency, accelerate growth and create lasting value.</p>
          </article>
          <article className="card border-t-4 border-t-royal p-7">
            <h2 className="text-2xl font-extrabold">Our Vision</h2>
            <p className="mt-4 leading-relaxed text-slate-text">To become a trusted technology partner for businesses by delivering intelligent, secure and future-ready digital solutions.</p>
          </article>
        </div>
        <p className="container-qp mt-10 text-center font-display text-xl font-extrabold text-navy">{site.statement}</p>
      </section>
      <CtaSection />
    </>
  );
}
