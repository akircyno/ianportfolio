"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { MediaProject, VideoProject } from "@/lib/portfolio-media";
import SectionHeading from "@/components/ui/SectionHeading";

function durationLabel(seconds: number) {
  const total = Math.round(seconds);
  return Math.floor(total / 60) + ":" + String(total % 60).padStart(2, "0");
}

export default function PortfolioGallery({ id, eyebrow, title, accent, description, projects, featuredId }: {
  id: string; eyebrow: string; title: string; accent: string; description: string;
  projects: MediaProject[]; featuredId?: string;
}) {
  const [category, setCategory] = useState("All");
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<MediaProject | null>(null);
  const categories = ["All", ...new Set(projects.map(item => item.category))];
  const filtered = category === "All" ? projects : projects.filter(item => item.category === category);
  const featured = filtered.find(item => item.id === featuredId);
  const remaining = filtered.filter(item => item.id !== featured?.id);
  const limit = id === "design" ? 6 : category === "All" ? 7 : 8;
  const visible = expanded ? remaining : remaining.slice(0, limit);

  return (
    <section id={id} className="relative z-10 scroll-mt-24 px-6 py-20 md:px-12 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={eyebrow} title={title} accent={accent}>{description}</SectionHeading>
        <div role="group" aria-label={title + " " + accent + " categories"} className="mb-8 flex flex-wrap gap-2" data-reveal>
          {categories.map(label => (
            <button key={label} type="button" aria-pressed={category === label}
              onClick={() => { setCategory(label); setExpanded(false); }}
              className={"min-h-11 rounded-full border px-4 py-2 text-xs font-bold tracking-wide transition-colors " +
                (category === label ? "border-[#00F5FF] bg-[#00F5FF] text-[#0A0A0F]" : "border-[#1E1E2E] bg-[#111118] text-[#94A3B8] hover:border-[#00F5FF]/50 hover:text-[#00F5FF]")}>
              {label} <span className="ml-1 opacity-60">{label === "All" ? projects.length : projects.filter(item => item.category === label).length}</span>
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">{filtered.length} projects in {category}.</p>
        {featured && featured.type === "video" ? (
          <div className="mb-10 grid items-center gap-6 border-y border-[#1E1E2E] py-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-10" data-reveal>
            <MediaButton item={featured} featured onOpen={() => setSelected(featured)} />
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#00F5FF]">Featured film / {durationLabel(featured.duration)}</p>
              <h3 className="mb-4 text-3xl font-black uppercase leading-tight tracking-tight md:text-4xl">{featured.title}</h3>
              <p className="text-sm leading-7 text-[#94A3B8]">{featured.description}</p>
              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#94A3B8]">
                <span>{featured.kind}</span><span>AI-assisted</span><span>Landscape</span>
              </div>
              <button type="button" onClick={() => setSelected(featured)} className="mt-7 inline-flex min-h-11 items-center gap-3 text-xs font-bold uppercase tracking-[0.15em] text-[#00F5FF]">
                Watch film <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>
        ) : null}
        <div className="grid grid-cols-2 items-start gap-x-4 gap-y-8 md:gap-x-6 lg:grid-cols-12">
          {visible.map(item => (
            <article key={item.id} className={item.type === "video"
              ? (item.width > item.height ? "col-span-2 sm:col-span-1 lg:col-span-4" : "col-span-1 lg:col-span-3")
              : "col-span-1 lg:col-span-4"}>
              <MediaButton item={item} onOpen={() => setSelected(item)} />
              <div className="pt-4">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#00F5FF] sm:text-xs">
                  {item.type === "video" ? item.kind : item.category}
                </p>
                <h3 className="text-sm font-bold leading-snug text-[#E2E8F0] sm:text-base">{item.title}</h3>
              </div>
            </article>
          ))}
        </div>
        {remaining.length > limit ? (
          <div className="mt-10 flex justify-center">
            <button type="button" onClick={() => setExpanded(open => !open)}
              aria-expanded={expanded}
              className="min-h-12 rounded-full border border-[#1E1E2E] px-7 py-3 text-xs font-bold uppercase tracking-widest text-[#E2E8F0] transition-colors hover:border-[#00F5FF] hover:text-[#00F5FF]">
              {expanded ? "Show selected work" : "View all " + filtered.length + " " + (id === "videos" ? "videos" : "designs")}
            </button>
          </div>
        ) : null}
        {selected ? <MediaViewer item={selected} items={filtered} onSelect={setSelected} onClose={() => setSelected(null)} /> : null}
      </div>
    </section>
  );
}

function MediaButton({ item, featured = false, onOpen }: { item: MediaProject; featured?: boolean; onOpen: () => void }) {
  const video = item.type === "video";
  return (
    <button type="button" onClick={onOpen} aria-label={(video ? "Play " : "View ") + item.title}
      className="group relative block w-full overflow-hidden rounded-lg border border-[#1E1E2E] bg-[#111118] text-left transition-colors duration-300 hover:border-[#00F5FF]/50"
      style={{ aspectRatio: item.width + " / " + item.height }}>
      <Image src={video ? item.poster : item.src} alt={item.title} fill
        sizes={featured ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 50vw"}
        className="object-contain transition-transform duration-500 motion-safe:group-hover:scale-[1.015]" />
      {video ? (
        <>
          <span aria-hidden="true" className={"absolute inset-0 flex items-center justify-center bg-black/10 transition-colors group-hover:bg-black/20 "}>
            <span className={"flex items-center justify-center rounded-full border border-white/50 bg-[#0A0A0F]/65 text-white backdrop-blur-sm transition-colors group-hover:border-[#00F5FF] group-hover:text-[#00F5FF] " + (featured ? "h-16 w-16" : "h-11 w-11")}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="m8 5 11 7-11 7V5Z" /></svg>
            </span>
          </span>
          <span className="absolute bottom-3 right-3 rounded bg-[#0A0A0F]/85 px-2 py-1 text-[11px] font-medium text-white">{durationLabel((item as VideoProject).duration)}</span>
        </>
      ) : (
        <span aria-hidden="true" className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-[#0A0A0F]/75 text-white">↗</span>
      )}
    </button>
  );
}

function MediaViewer({ item, items, onClose, onSelect }: {
  item: MediaProject; items: MediaProject[]; onClose: () => void; onSelect: (item: MediaProject) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [failed, setFailed] = useState(false);
  const imageItems = items.filter(project => project.type === "image");
  const index = imageItems.findIndex(project => project.id === item.id);
  function move(direction: number) {
    const next = imageItems[(index + direction + imageItems.length) % imageItems.length];
    if (next) onSelect(next);
  }
  useEffect(() => {
    const element = dialog.current;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    element?.showModal();
    document.body.style.overflow = "hidden";
    document.body.classList.add("media-preview-open");
    return () => {
      element?.close();
      document.body.style.overflow = overflow;
      document.body.classList.remove("media-preview-open");
      previous?.focus();
    };
  }, []);
  useEffect(() => { setFailed(false); }, [item.id]);

  return (
    <dialog ref={dialog} aria-labelledby="media-viewer-title" aria-describedby="media-viewer-description"
      className="media-dialog"
      onClose={onClose} onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={event => {
        if (item.type !== "image") return;
        if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
        if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
      }}>
      <div className="overflow-hidden rounded-xl border border-[#1E1E2E] bg-[#111118]">
        <div className="flex items-center justify-between gap-4 border-b border-[#1E1E2E] px-5 py-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[#94A3B8]">{item.type === "video" ? item.kind : item.category}</p>
          <button type="button" autoFocus onClick={onClose} aria-label="Close media preview" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#1E1E2E] text-2xl text-white hover:border-[#00F5FF] hover:text-[#00F5FF]">×</button>
        </div>
        <div className="flex min-h-0 items-center justify-center bg-black">
          {item.type === "video" ? (
            <video key={item.id} controls playsInline preload="metadata" poster={item.poster}
              width={item.width} height={item.height} aria-label={item.title} onError={() => setFailed(true)}
              className="max-h-[65dvh] w-full object-contain">
              <source src={item.src} type="video/mp4" />
              {item.captions ? <track kind="captions" src={item.captions} srcLang="en" label="English" default /> : null}
              Your browser does not support this video. <a href={item.src}>Open the video</a>.
            </video>
          ) : (
            <div className="relative w-full" style={{ aspectRatio: item.width + " / " + item.height, maxHeight: "68dvh" }}>
              <Image key={item.id} src={item.src} alt={item.title + ". " + item.description}
                fill loading="eager" sizes="(min-width: 1024px) 700px, 95vw" className="object-contain" />
            </div>
          )}
        </div>
        <div className="p-5 md:px-7 md:py-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row">
            <div>
              <h3 id="media-viewer-title" className="text-xl font-bold text-[#E2E8F0]">{item.title}</h3>
              <p id="media-viewer-description" className="mt-2 max-w-3xl text-sm leading-6 text-[#94A3B8]">{item.description}</p>
            </div>
            {item.type === "image" && imageItems.length > 1 ? (
              <div className="flex shrink-0 gap-2">
                <button type="button" onClick={() => move(-1)} aria-label="Previous image" className="viewer-arrow">←</button>
                <button type="button" onClick={() => move(1)} aria-label="Next image" className="viewer-arrow">→</button>
              </div>
            ) : null}
          </div>
          {item.type === "video" ? <p className="mt-3 text-xs text-[#94A3B8]">{item.aiAssisted ? "AI-assisted production" : "Video editing"} · {durationLabel(item.duration)} · {item.width > item.height ? "Landscape" : "Vertical"}</p> : null}
          {item.tools?.length ? <p className="mt-3 text-sm text-[#94A3B8]">Tools: {item.tools.join(", ")}</p> : null}
          {item.approach ? <p className="mt-2 text-sm text-[#94A3B8]">{item.approach}</p> : null}
          {failed ? <p role="alert" className="mt-3 text-sm text-[#E2E8F0]">The video could not load. <a href={item.src} target="_blank" rel="noreferrer" className="text-[#00F5FF] underline">Open the video file</a>.</p> : null}
        </div>
      </div>
    </dialog>
  );
}
