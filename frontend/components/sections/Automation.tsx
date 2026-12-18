import SectionHeading from "@/components/ui/SectionHeading";

const applications = [
  ["Connect creative tools", "Bring AI tools into a repeatable production workflow, with clear inputs and review points."],
  ["Reduce repetitive work", "Automate routine preparation and content tasks so more time goes into creative decisions."],
  ["Build useful applications", "Use AI coding agents and a web development foundation to create and refine digital solutions."],
];

export default function Automation() {
  return (
    <section id="automation" className="relative z-10 scroll-mt-24 px-6 py-20 md:px-12">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading eyebrow="06 / Creative + technical" title="Better workflows." accent="More room to create.">I bring a developer&apos;s approach to creative production: identify the repeated work, build a useful tool, and keep human review where it matters.</SectionHeading>
          <a href="#work" className="inline-flex min-h-11 items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#00F5FF]">Explore my development background <span aria-hidden="true">↘</span></a>
        </div>
        <div data-reveal>
          {applications.map(([title, detail]) => (
            <article key={title} className="border-t border-[#1E1E2E] py-6">
              <h3 className="mb-2 text-lg font-bold text-[#E2E8F0]">{title}</h3>
              <p className="text-sm leading-7 text-[#94A3B8]">{detail}</p>
            </article>
          ))}
          <p className="border-t border-[#1E1E2E] pt-5 text-xs leading-6 text-[#94A3B8]">Technical foundation: Next.js · React · TypeScript · Tailwind CSS · Supabase · WordPress · Figma</p>
        </div>
      </div>
    </section>
  );
}
