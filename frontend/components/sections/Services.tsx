import SectionHeading from "@/components/ui/SectionHeading";
import Turnaround from "@/components/sections/Turnaround";

const formats = [
  ["Short-form video", "15–30 second concepts for social feeds, product demonstrations, and entertaining or educational content."],
  ["Cinematic showcases", "Visual concepts built around camera movement, lighting, composition, and a clear sequence of shots."],
  ["YouTube & longer edits", "3–5 minute video briefs with room for narrative structure, clear explanations, and supporting visuals."],
  ["Supporting creative", "Thumbnails, marketing graphics, storyboard development, and platform-specific campaign assets."],
];

export default function Services() {
  return (
    <section id="services" className="relative z-10 scroll-mt-24 px-6 py-20 md:px-12">
      <div className="mx-auto max-w-7xl rounded-3xl border border-[#1E1E2E] bg-[#111118] p-6 py-12 sm:p-10 md:p-14">
        <SectionHeading eyebrow="08 / Production formats" title="Built around" accent="the brief.">Open to AI creative, video production, graphic design, and automation opportunities.</SectionHeading>
        <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {formats.map(([title, detail]) => <article key={title} className="border-t border-[#1E1E2E] pt-5" data-reveal><h3 className="mb-2 text-lg font-bold text-[#E2E8F0]">{title}</h3><p className="text-sm leading-7 text-[#94A3B8]">{detail}</p></article>)}
        </div>
        <div className="mt-10 flex flex-col items-start gap-6 border-t border-[#1E1E2E] pt-7 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-sm leading-7 text-[#94A3B8]">I&apos;m open to integrating Videfy into my production process and adapting to the tools and creative standards of the team.</p>
          <a href="#contact" className="shrink-0 rounded-full bg-[#00F5FF] px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-[#0A0A0F] transition-transform hover:-translate-y-0.5">Let&apos;s talk</a>
        </div>
        <Turnaround />
      </div>
    </section>
  );
}
