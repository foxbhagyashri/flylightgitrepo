import React from "react";
import Image from "next/image";
import { ArrowUpRight, PhoneCall, ArrowRight } from "lucide-react";

const projects = [
  {
    category: "Business Strategy",
    title: "Business Consulting",
    image: "/images/about-team.jpg",
    summary: "Enterprise operating model redesign for Fortune 500 expansion.",
  },
  {
    category: "Digital Transformation",
    title: "Digital Agency",
    image: "/images/choose-consulting.jpg",
    summary: "Omnichannel growth architecture and automated revenue funnels.",
  },
  {
    category: "Supply Chain",
    title: "Inventory Management",
    image: "/images/team-consulting.jpg",
    summary: "Predictive stock optimization reducing carrying costs by 34%.",
  },
  {
    category: "Corporate Finance",
    title: "Business Accounting",
    image: "/images/hero-consulting.jpg",
    summary: "Automated treasury reporting and multi-region tax compliance.",
  },
];

export default function ProjectsAndRequestSection() {
  return (
    <>
      {/* Projects Section */}
      <section
        id="projects"
        className="py-20 lg:py-28 bg-white dark:bg-[#0b0c39]"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-xl">
              <p className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#f7a400] mb-3">
                OUR PROJECTS
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#14176c] dark:text-white leading-[1.18]">
                Let&apos;s Discover All Our Clients Recent Project
              </h2>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#14176c] hover:bg-[#f7a400] text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-md transition-colors self-start md:self-auto"
            >
              <span>SEE ALL PROJECTS</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {projects.map((project) => (
              <div
                key={project.title}
                className="group relative rounded-2xl overflow-hidden bg-[#0e104b] aspect-[4/5] shadow-md hover:shadow-2xl transition-all duration-300"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c39] via-[#0b0c39]/45 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-3">
                  <div>
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#f7a400] mb-1.5">
                      {project.category}
                    </span>
                    <h4 className="font-heading text-xl font-bold text-white mb-1">
                      {project.title}
                    </h4>
                    <p className="text-xs text-slate-300 line-clamp-2">
                      {project.summary}
                    </p>
                  </div>

                  <a
                    href="#contact"
                    aria-label={`View ${project.title}`}
                    className="w-10 h-10 rounded-full bg-[#f7a400] text-white flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:rotate-45"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Request / Free Consultation CTA Banner */}
      <section className="relative py-24 lg:py-32 bg-[#0e104b] overflow-hidden">
        <Image
          src="/images/team-consulting.jpg"
          alt="Corporate consulting call to action"
          fill
          className="object-cover grayscale opacity-45"
        />
        <div className="absolute inset-0 bg-[#14176c]/55" />

        {/* Subtle Geometric Maze Line-Art Top-Left & Bottom-Right */}
        <svg
          className="absolute top-0 left-0 w-64 h-64 text-white/[0.12] pointer-events-none"
          viewBox="0 0 240 240"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0 30H130V110H50V190H170V70H220"
            stroke="currentColor"
            strokeWidth="12"
          />
          <path d="M0 95H85V155H145V30" stroke="currentColor" strokeWidth="10" />
        </svg>

        <svg
          className="absolute bottom-0 right-0 w-64 h-64 text-white/[0.12] pointer-events-none rotate-180"
          viewBox="0 0 240 240"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0 30H130V110H50V190H170V70H220"
            stroke="currentColor"
            strokeWidth="12"
          />
          <path d="M0 95H85V155H145V30" stroke="currentColor" strokeWidth="10" />
        </svg>

        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 relative z-10 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-bold text-white leading-[1.2] max-w-2xl mx-auto mb-9">
            Offering The Best Experience Of Business Consulting Services
          </h2>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 bg-[#14176c] hover:bg-[#f7a400] text-white font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-md shadow-xl transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>REQUEST A FREE CALL</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="tel:+8896006002"
              className="flex items-center gap-3.5 text-white hover:text-[#f7a400] transition-colors group"
            >
              <PhoneCall className="w-8 h-8 text-[#f7a400] stroke-[1.75] transition-transform duration-300 group-hover:scale-110" />
              <div className="text-left">
                <span className="block text-xs text-slate-200 font-medium">
                  Toll Free Call
                </span>
                <span className="font-heading text-xl font-bold tracking-wide">
                  + 88 ( 9600 ) 6002
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
