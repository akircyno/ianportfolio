import SectionHeading from "@/components/ui/SectionHeading";

const steps = [
  ["Concept & research", "Understand the brief, audience, platform, and visual direction.", "A clear creative brief"],
  ["Creative direction", "Develop visual references, storyboards, framing, and shot sequencing.", "A purposeful shot plan"],
  ["AI generation", "Create and iterate on images, characters, environments, and video sequences.", "Visuals that follow the direction"],
  ["Editing & refinement", "Refine transitions, pacing, shot consistency, sound, and the story.", "A cohesive edit"],
  ["Final delivery", "Review the finished work and export the required formats for each platform.", "Platform-ready assets"],
];

export default function Workflow() {
  return (
    <section id="process" className="relative z-10 scroll-mt-24 px-6 py-20 md:px-12">
      <div className="mx-auto max-w-7xl border-y border-[#1E1E2E] py-14">
        <SectionHeading eyebrow="05 / The creative process" title="From brief" accent="to final frame.">Every generation is part of a larger production process, with a concept to guide it and an edit to bring it together.</SectionHeading>
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map(([title, detail, output], index) => (
            <li key={title} className="border-t border-[#1E1E2E] pt-5" data-reveal>
              <span className="font-mono text-sm text-[#00F5FF]">0{index + 1}</span>
              <h3 className="mb-3 mt-5 text-base font-bold text-[#E2E8F0]">{title}</h3>
              <p className="text-sm leading-6 text-[#94A3B8]">{detail}</p>
              <p className="mt-4 text-xs leading-5 text-[#E2E8F0]">{output}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
