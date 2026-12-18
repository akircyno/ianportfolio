import SectionHeading from "@/components/ui/SectionHeading";

const disciplines = [
  ["AI creative production", "Video, image generation, and visual storytelling"],
  ["Graphic design", "Campaign visuals, thumbnails, and storyboards"],
  ["Automation & development", "Practical tools that support the creative process"],
];

export default function About() {
  return (
    <section id="about" className="relative z-10 scroll-mt-24 px-6 py-20 md:px-12">
      <div className="mx-auto grid max-w-7xl gap-10 border-t border-[#1E1E2E] pt-16 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading eyebrow="03 / About me" title="Creative eye." accent="Technical mind." />
          <div className="space-y-4 text-base leading-7 text-[#94A3B8]" data-reveal>
            <p>I&apos;m <strong className="text-[#E2E8F0]">Ian Aquino</strong>, an AI creative specialist and digital creator based in the Philippines. I work across AI video, editing, graphic design, and automation.</p>
            <p>I think about the complete piece: the idea, framing, camera movement, lighting, typography, and the rhythm of an edit. The tools serve that direction.</p>
            <p>My foundation in UI/UX and website development also lets me build the systems and digital experiences around the creative work.</p>
          </div>
        </div>
        <div className="flex flex-col justify-center" data-reveal>
          {disciplines.map(([name, detail], index) => (
            <div key={name} className="flex gap-5 border-b border-[#1E1E2E] py-6">
              <span className="pt-1 font-mono text-xs text-[#00F5FF]">0{index + 1}</span>
              <div><h3 className="mb-2 text-xl font-bold text-[#E2E8F0]">{name}</h3><p className="text-sm leading-6 text-[#94A3B8]">{detail}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
