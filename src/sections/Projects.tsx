import { useState, useRef } from "react";
import {
  Briefcase,
  CircleDot,
  Globe,
  Palette,
  Zap,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ArrowUpRight,
} from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
import Github from "@/components/icons/Github";

interface ProjectItem {
  id: string;
  title: string;
  category: "Full Stack" | "Web Apps" | "UI Components";
  description: string;
  image: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
}

const projects: ProjectItem[] = [
  {
    id: "ecommerce",
    title: "E-Commerce Platform",
    category: "Full Stack",
    description:
      "Full-stack online shopping application with real-time inventory management, Stripe payment processing, and responsive analytics.",
    image: "/projects/ecommerce.jpg",
    tags: ["Next.js", "Stripe", "PostgreSQL", "Tailwind CSS"],
    liveUrl: "https://ecommerce-store-demo.vercel.app",
    githubUrl: "https://github.com/Mohitbyte29/E-Commerce-Platform",
  },
  {
    id: "task-dashboard",
    title: "Task Management Dashboard",
    category: "Web Apps",
    description:
      "Collaborative project management tool with drag-and-drop Kanban boards, team productivity charts, and live updates.",
    image: "/projects/dashboard.jpg",
    tags: ["React", "TypeScript", "Node.js", "Tailwind CSS"],
    liveUrl: "https://task-dashboard-demo.vercel.app",
    githubUrl: "https://github.com/Mohitbyte29/Task-Management-Dashboard",
  },
  {
    id: "component-library",
    title: "Component Library",
    category: "UI Components",
    description:
      "Comprehensive React component library with 50+ accessible, fully customizable, and beautifully animated UI components.",
    image: "/projects/components.jpg",
    tags: ["React", "Tailwind CSS", "Radix UI", "TypeScript"],
    liveUrl: "https://ui-components-library.vercel.app",
    githubUrl: "https://github.com/Mohitbyte29/UI-Component-Library",
  },
  {
    id: "jobkar",
    title: "JobKar — Job & Internship Portal",
    category: "Full Stack",
    description:
      "Modern hiring and internship discovery platform featuring role-based dashboards, Prisma ORM, JWT auth, and application workflows.",
    image: "/projects/jobkar.jpg",
    tags: ["React", "Node.js", "Express", "Prisma", "MySQL", "Zod"],
    liveUrl: "https://github.com/MohitByte29/JobKar",
    githubUrl: "https://github.com/MohitByte29/JobKar",
  },
  {
    id: "ai-assistant",
    title: "AI Writing Assistant",
    category: "Web Apps",
    description:
      "Intelligent content workspace powered by generative AI with tailored prompt templates, tone adjustment, and smart exports.",
    image: "/projects/ai-assistant.jpg",
    tags: ["React", "OpenAI API", "Python", "FastAPI", "Tailwind"],
    liveUrl: "https://ai-writing-studio.vercel.app",
    githubUrl: "https://github.com/Mohitbyte29/AI-Writing-Assistant",
  },
];

type CategoryFilter = "All" | "Web Apps" | "UI Components" | "Full Stack";

const filterTabs: { label: CategoryFilter; icon: React.ComponentType<{ className?: string }> }[] = [
  { label: "All", icon: CircleDot },
  { label: "Web Apps", icon: Globe },
  { label: "UI Components", icon: Palette },
  { label: "Full Stack", icon: Zap },
];

export const Projects = () => {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("All");
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const filteredProjects = projects.filter(
    (project) => activeFilter === "All" || project.category === activeFilter
  );

  const handleScroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = scrollContainerRef.current.clientWidth * 0.85;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="project" className="py-24 md:py-32 relative overflow-hidden bg-[#0c1015]/60">
      {/* Ambient background glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-primary/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/4 right-5 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 left-5 w-80 h-80 bg-highlight/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-12">
          {/* Pill Badge */}
          <div className="inline-flex items-center justify-center mb-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/40 bg-primary/10 text-primary text-sm font-medium backdrop-blur-md shadow-[0_0_15px_rgba(32,178,166,0.15)]">
              <Briefcase className="w-4 h-4 text-primary" />
              My Work
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4">
            Featured Projects
          </h2>

          {/* Subtitle */}
          <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto">
            Showcasing my best work and achievements
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mb-14">
          {filterTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeFilter === tab.label;

            return (
              <div key={tab.label} className="relative group">
                {/* Glowing halo behind active filter */}
                {isActive && (
                  <div className="absolute inset-0 bg-primary/40 rounded-full blur-md -z-10 transition-all duration-300 scale-105" />
                )}
                <button
                  type="button"
                  onClick={() => setActiveFilter(tab.label)}
                  className={`relative flex items-center gap-2.5 px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-primary/20 text-white border border-primary shadow-[0_0_20px_rgba(32,178,166,0.4)]"
                      : "bg-[#141a21]/90 text-muted-foreground border border-white/10 hover:text-white hover:border-white/20 hover:bg-[#18212a]"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 transition-colors ${
                      isActive ? "text-primary" : "text-muted-foreground group-hover:text-white"
                    }`}
                  />
                  <span>{tab.label}</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Project Carousel Slider */}
        <div className="relative group/carousel max-w-7xl mx-auto">
          {/* Left Arrow Button */}
          <button
            type="button"
            onClick={() => handleScroll("left")}
            aria-label="Previous projects"
            className="hidden md:flex absolute -left-4 lg:-left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full items-center justify-center bg-[#131920]/90 hover:bg-[#1f2832] text-white/80 hover:text-white border border-white/15 hover:border-primary/60 backdrop-blur-xl shadow-xl transition-all duration-300 hover:scale-110 active:scale-95"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Right Arrow Button */}
          <button
            type="button"
            onClick={() => handleScroll("right")}
            aria-label="Next projects"
            className="hidden md:flex absolute -right-4 lg:-right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full items-center justify-center bg-[#131920]/90 hover:bg-[#1f2832] text-white/80 hover:text-white border border-white/15 hover:border-primary/60 backdrop-blur-xl shadow-xl transition-all duration-300 hover:scale-110 active:scale-95"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Scrollable Track */}
          <div
            ref={scrollContainerRef}
            className="flex items-stretch gap-6 md:gap-8 overflow-x-auto pb-6 pt-2 px-2 snap-x snap-mandatory scroll-smooth no-scrollbar"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="w-[310px] sm:w-[360px] md:w-[410px] lg:w-[420px] flex-shrink-0 snap-start flex flex-col bg-[#121820]/90 rounded-3xl border border-white/[0.08] overflow-hidden group hover:border-primary/50 transition-all duration-500 shadow-xl hover:shadow-[0_12px_40px_rgba(0,0,0,0.6)]"
              >
                {/* Mockup Preview Area */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#090d11]">
                  {/* Category Pill in top-left corner */}
                  <div className="absolute top-4 left-4 z-20">
                    <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-xs font-medium text-white/90">
                      {project.category}
                    </span>
                  </div>

                  {/* Mockup Image */}
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Gradient bottom overlay on image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121820] via-transparent to-transparent opacity-80" />

                  {/* Action Link Icons in bottom-right corner of image */}
                  <div className="absolute bottom-3 right-3 z-20 flex items-center gap-2">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.title} live demo`}
                      className="w-9 h-9 rounded-xl bg-black/70 backdrop-blur-md border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:bg-primary hover:border-primary transition-all duration-300 shadow-lg hover:scale-110 active:scale-95"
                      title="Live Demo"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.title} GitHub repository`}
                      className="w-9 h-9 rounded-xl bg-black/70 backdrop-blur-md border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:bg-primary hover:border-primary transition-all duration-300 shadow-lg hover:scale-110 active:scale-95"
                      title="GitHub Repository"
                    >
                      <Github size={18} />
                    </a>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-white/[0.06]">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-[#182028] text-xs font-medium text-muted-foreground border border-white/5 hover:border-primary/40 hover:text-primary transition-all duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile swipe indicator */}
          <div className="flex md:hidden items-center justify-center gap-2 mt-4 text-xs text-muted-foreground">
            <span>Swipe horizontally to view more projects</span>
          </div>
        </div>

        {/* View All Projects CTA */}
        <div className="text-center mt-16">
          <a
            href="https://github.com/Mohitbyte29"
            target="_blank"
            rel="noreferrer"
            className="inline-block"
          >
            <AnimatedBorderButton>
              View All Projects
              <ArrowUpRight className="w-5 h-5 ml-1" />
            </AnimatedBorderButton>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;