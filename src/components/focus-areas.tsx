import { CodeXml, CloudCog, Workflow, ShieldCheck, Smartphone, Sparkles } from "lucide-react";

const areas = [
  { icon: CodeXml, title: "Custom software engineering", text: "Applications designed around business needs" },
  { icon: Smartphone, title: "Web and mobile application development", text: "Digital experiences for customers and teams" },
  { icon: Sparkles, title: "Artificial intelligence and Generative AI", text: "Intelligent features for business software" },
  { icon: CloudCog, title: "Cloud and infrastructure management", text: "AWS · Google Cloud · Azure" },
  { icon: Workflow, title: "Digital transformation and automation", text: "Workflows and integrations" },
  { icon: ShieldCheck, title: "Cybersecurity and technology reliability", text: "Hardening and vulnerability management" },
];

export function FocusAreas() {
  return (
    <div className="relative">
      <div aria-hidden className="absolute inset-0 rounded-[32px] bg-gradient-to-br from-royal/10 via-cyan/5 to-transparent blur-2xl" />
      <div className="relative rounded-3xl border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-[15px] font-bold text-navy">Core focus areas</h3>
          <span className="text-[12.5px] font-semibold text-royal">One connected partner</span>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {areas.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="flex items-center gap-3 rounded-2xl border border-line bg-gradient-to-br from-mist/70 to-white p-4"
            >
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-royal to-electric text-white">
                <Icon aria-hidden className="size-5" strokeWidth={1.9} />
              </span>
              <span>
                <span className="block font-display text-[15px] font-bold text-navy">{title}</span>
                <span className="block text-[13.5px] text-slate-text">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
