import Image from "next/image";

export default function Hero() {
  return (
    <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col-reverse items-center justify-center gap-14 px-6 pb-16 pt-14 md:flex-row md:gap-12 md:px-12 md:pb-24 md:pt-24 lg:gap-24">
      <section className="flex min-w-0 flex-[1.2] flex-col items-center text-center md:items-start md:text-left">
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#94A3B8]">Creative direction. Moving images. Thoughtful systems.</p>
        <p className="mb-5 text-5xl font-black uppercase leading-[0.9] tracking-tight text-[#E2E8F0] md:text-7xl lg:text-[5.5rem]">
          Ian<br /><span className="text-[#00F5FF]" style={{ textShadow: "0 0 20px rgba(0,245,255,0.35)" }}>Aquino</span>
        </p>
        <h1 className="mb-4 max-w-xl text-2xl font-bold leading-tight tracking-tight text-[#E2E8F0] md:text-3xl">AI Creative Specialist<br />&amp; Digital Creator</h1>
        <p className="mb-6 max-w-lg text-xs font-medium leading-6 tracking-wide text-[#00F5FF] sm:text-sm">AI Video Creator &amp; Editor · Graphic Designer · AI Automation Developer</p>
        <p className="mb-8 max-w-xl text-sm leading-7 text-[#94A3B8] md:text-base">
          I combine AI-powered creative tools, cinematic storytelling, graphic design, and automation to turn ideas into visual experiences. My background in website development connects creative direction with technical execution.
        </p>
        <div className="flex flex-wrap justify-center gap-3 md:justify-start">
          <a href="#videos" className="rounded-full border border-[#00F5FF] bg-[#00F5FF] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-[#0A0A0F] shadow-[0_0_20px_rgba(0,245,255,0.2)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(0,245,255,0.35)]">Explore creative work</a>
          <a href="#contact" className="rounded-full border border-[#1E1E2E] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-[#E2E8F0] transition-colors hover:border-[#00F5FF] hover:text-[#00F5FF]">Contact me</a>
        </div>
      </section>
      <div className="relative flex shrink-0 flex-1 items-center justify-center py-7 md:py-0">
        <div aria-hidden="true" className="absolute h-[270px] w-[270px] animate-[spin_20s_linear_infinite] rounded-full border border-[#00F5FF]/20 lg:h-[380px] lg:w-[380px]" />
        <div aria-hidden="true" className="absolute h-[300px] w-[300px] animate-[spin_30s_linear_infinite_reverse] rounded-full border border-[#7C3AED]/20 lg:h-[430px] lg:w-[430px]" />
        <div aria-hidden="true" className="absolute h-56 w-56 rounded-full md:h-80 md:w-80" style={{ background: "radial-gradient(circle, rgba(0,245,255,0.10) 0%, transparent 70%)" }} />
        <div className="relative z-10 h-52 w-52 overflow-hidden rounded-full border-2 border-[#00F5FF]/30 bg-[#111118] shadow-[0_0_40px_rgba(0,245,255,0.1)] lg:h-80 lg:w-80">
          <Image src="/images/profile/profile.png" alt="Ian Aquino" width={384} height={384} sizes="(min-width: 1024px) 320px, 208px" priority className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
        </div>
      </div>
    </div>
  );
}
