import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Work from "@/components/sections/Work";
import Skills from "@/components/sections/Skills";
import Services from "@/components/sections/Services";
import Contact from "@/components/sections/Contact";
import Workflow from "@/components/sections/Workflow";
import Automation from "@/components/sections/Automation";
import PortfolioGallery from "@/components/sections/PortfolioGallery";
import GridBackground from "@/components/ui/GridBackground";
import MotionReveal from "@/components/ui/MotionReveal";
import { graphicProjects, videoProjects } from "@/lib/portfolio-media";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#0A0A0F] font-sans text-[#E2E8F0] selection:bg-[rgba(0,245,255,0.25)] selection:text-[#00F5FF]">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <GridBackground />
      <Navbar />
      <main id="main-content">
        <Hero />
        <PortfolioGallery id="videos" eyebrow="01 / Selected motion" title="AI & Video" accent="Portfolio"
          description="Cinematic showcases, creative promos, and social edits. Explore the work, from widescreen sequences to vertical storytelling."
          projects={videoProjects} featuredId="automotive-after-dark" />
        <PortfolioGallery id="design" eyebrow="02 / Visual design" title="Graphic Design" accent="Portfolio"
          description="Product visuals, hospitality campaigns, and gaming graphics. Designed to give each message a clear visual hierarchy."
          projects={graphicProjects} />
        <About />
        <Skills />
        <Workflow />
        <Automation />
        <Work />
        <Services />
      </main>
      <Contact />
      <MotionReveal />
    </div>
  );
}
