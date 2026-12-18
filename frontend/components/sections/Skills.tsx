import SectionHeading from "@/components/ui/SectionHeading";

const capabilities = [
  { title: "AI video & cinematic production", detail: "Text-to-video and image-to-video generation, shot sequencing, prompt iteration, and editing for a coherent visual story.", tools: ["Kling AI", "Higgsfield AI", "Krea AI"], output: "Camera movement · Lighting · Composition · Pacing" },
  { title: "Visual development & graphic design", detail: "AI image generation, visual references, storyboards, thumbnails, marketing graphics, and supporting campaign assets.", tools: ["Krea AI", "Grok", "Photoshop", "Illustrator", "Canva"], output: "Art direction · Typography · Color · Visual consistency" },
  { title: "Concepts, prompts & production planning", detail: "Research a brief, explore creative directions, shape a narrative, and turn ideas into prompts and a practical shot plan.", tools: ["ChatGPT", "Grok"], output: "Concept research · Creative prompts · Storyboarding" },
  { title: "AI-assisted development & automation", detail: "Use coding agents to build applications, improve digital tools, and connect repetitive production tasks into useful workflows.", tools: ["Claude Code", "ChatGPT", "Google Antigravity"], output: "Workflow automation · AI-assisted applications · Technical execution" },
];

export default function Skills() {
  return (
    <section id="skills" className="relative z-10 scroll-mt-24 px-6 py-20 md:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="04 / Applied expertise" title="Tools with" accent="purpose.">I combine platforms according to the brief, the visual direction, and the work each stage needs.</SectionHeading>
        <div className="grid gap-x-12 md:grid-cols-2">
          {capabilities.map((item, index) => (
            <article key={item.title} className="border-t border-[#1E1E2E] py-8" data-reveal>
              <p className="mb-4 font-mono text-xs text-[#00F5FF]">0{index + 1}</p>
              <h3 className="mb-3 text-xl font-bold text-[#E2E8F0]">{item.title}</h3>
              <p className="mb-5 max-w-xl text-sm leading-7 text-[#94A3B8]">{item.detail}</p>
              <div className="mb-4 flex flex-wrap gap-2">{item.tools.map(tool => <span key={tool} className="rounded-full border border-[#1E1E2E] bg-[#111118] px-3 py-1.5 text-xs text-[#E2E8F0]">{tool}</span>)}</div>
              <p className="text-xs leading-6 text-[#94A3B8]">{item.output}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
