import type { ReactNode } from "react";

export default function SectionHeading({ eyebrow, title, accent, children }: {
  eyebrow: string; title: string; accent: string; children?: ReactNode;
}) {
  return (
    <div className="mb-10 max-w-3xl" data-reveal>
      <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#00F5FF]">{eyebrow}</p>
      <h2 className="text-4xl font-black uppercase leading-tight tracking-tight text-[#E2E8F0] md:text-5xl">
        {title} <span className="text-[#00F5FF]">{accent}</span>
      </h2>
      {children ? <p className="mt-4 max-w-2xl text-base leading-7 text-[#94A3B8]">{children}</p> : null}
    </div>
  );
}
