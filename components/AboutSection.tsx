"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Target, Presentation, Trophy } from "lucide-react";

const brandLogos = [
  "Norstar",
  "FinEdge",
  "VentureX",
  "StratCorp",
  "ApexGlobal",
  "QuantumBi",
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Partner / Brand Logo Marquee */}
      <div className="bg-white dark:bg-[#0e104b] border-b border-slate-100 dark:border-white/10 py-10 overflow-hidden">
        <div className="relative flex overflow-hidden">
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused] items-center gap-12 sm:gap-16 opacity-80">
            {[...brandLogos, ...brandLogos, ...brandLogos, ...brandLogos].map(
              (brand, idx) => (
                <div
                  key={`${brand}-${idx}`}
                  className="flex items-center gap-2.5 text-[#14176c] dark:text-slate-300 font-heading font-bold text-xl tracking-tight hover:text-[#f7a400] transition-colors cursor-default shrink-0 px-2"
                >
                  <span className="w-3 h-3 rounded-sm bg-[#f7a400] inline-block rotate-45" />
                  <span>{brand}</span>
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {/* About Us Section */}
      <section
        ref={sectionRef}
        id="about"
        className="py-20 lg:py-28 bg-white dark:bg-[#0b0c39] overflow-hidden relative"
      >
        {/* Subtle Wavy Contour Lines Bottom-Left (matching screenshot) */}
        <svg
          className="absolute bottom-0 left-0 w-[440px] h-[360px] text-slate-200/70 dark:text-white/[0.05] pointer-events-none"
          viewBox="0 0 440 360"
          fill="none"
          aria-hidden="true"
        >
          {[0, 18, 36, 54, 72, 90, 108].map((offset) => (
            <path
              key={offset}
              d={`M-40 ${80 + offset} C 80 ${40 + offset}, 160 ${240 + offset}, 340 ${210 + offset} C 400 ${200 + offset}, 430 ${250 + offset}, 460 ${290 + offset}`}
              stroke="currentColor"
              strokeWidth="1.2"
            />
          ))}
        </svg>

        {/* Right Decorative Floating Orb + Dotted Triangle (matching screenshot) */}
        <div className="hidden lg:block absolute right-14 top-1/2 -translate-y-12 pointer-events-none">
          <div className="relative w-32 h-32 animate-float-slow">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#e2e8f0] to-[#cbd5e1]/40 dark:from-[#191d88] dark:to-transparent absolute top-0 left-0 blur-[0.5px]" />
            <svg
              className="w-20 h-20 text-[#9597c8]/60 absolute bottom-0 right-2"
              viewBox="0 0 80 80"
              fill="currentColor"
              aria-hidden="true"
            >
              {[0, 1, 2, 3, 4, 5].map((row) =>
                Array.from({ length: row + 1 }).map((_, col) => (
                  <circle
                    key={`${row}-${col}`}
                    cx={14 + col * 10}
                    cy={14 + row * 10}
                    r="1.6"
                  />
                ))
              )}
            </svg>
          </div>
        </div>

        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Hexagon Image + Amber Shapes + Rotating Experience Badge */}
            <div
              className={`lg:col-span-6 flex justify-center relative transition-all duration-700 ease-out ${
                inView
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-10"
              }`}
            >
              <div className="relative w-full max-w-[460px] aspect-square flex items-center justify-center">
                {/* Diagonal Amber Pills Behind Hexagon */}
                <span className="absolute top-[22%] left-[4%] w-24 h-7 rounded-full bg-[#f7a400] -rotate-[30deg] shadow-md animate-float-slow" />
                <span className="absolute top-[26%] right-[4%] w-28 h-8 rounded-full bg-[#f7a400] -rotate-[30deg] shadow-md animate-float-slow [animation-delay:1.2s]" />
                <span className="absolute bottom-[20%] left-[8%] w-24 h-7 rounded-full bg-[#f7a400] -rotate-[30deg] shadow-md animate-float-slow [animation-delay:0.6s]" />
                <span className="absolute bottom-[16%] left-[2%] w-3.5 h-3.5 rounded-full bg-[#f7a400] animate-pulse" />
                <span className="absolute top-[38%] right-[2%] w-3.5 h-3.5 rounded-full bg-[#f7a400] animate-pulse" />

                {/* Hexagonal Clipped Team Image */}
                <div
                  className="relative w-[84%] h-[88%] drop-shadow-2xl group"
                  style={{
                    clipPath:
                      "polygon(50% 2%, 95% 26%, 95% 74%, 50% 98%, 5% 74%, 5% 26%)",
                  }}
                >
                  <Image
                    src="/images/about-team.jpg"
                    alt="Apexa consulting team collaborating"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Circular Rotating Experience Badge (Bottom Center) */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full bg-[#14176c] shadow-2xl border-4 border-white dark:border-[#0b0c39] flex items-center justify-center z-20">
                  {/* Rotating Circular Text SVG */}
                  <svg
                    viewBox="0 0 120 120"
                    className="w-full h-full animate-[spin_18s_linear_infinite]"
                    aria-hidden="true"
                  >
                    <defs>
                      <path
                        id="experienceCirclePath"
                        d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                      />
                    </defs>
                    <text
                      fill="#ffffff"
                      fontSize="10.2"
                      fontWeight="700"
                      letterSpacing="2.8"
                    >
                      <textPath href="#experienceCirclePath" startOffset="0%">
                        YEARS OF • EXPERIENCE 25 •
                      </textPath>
                    </text>
                  </svg>

                  {/* Center Amber Circle with Trophy */}
                  <div className="absolute w-14 h-14 rounded-full bg-[#f7a400] flex items-center justify-center text-white shadow-inner">
                    <Trophy className="w-6 h-6" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div
              className={`lg:col-span-6 pt-4 lg:pt-0 transition-all duration-700 delay-150 ease-out ${
                inView
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-10"
              }`}
            >
              <p className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#f7a400] mb-3">
                SIMPLY KNOW ABOUT
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#14176c] dark:text-white leading-[1.18] mb-7">
                We Help Organizations To Make Ultimate Businesses Growth
                Success.
              </h2>

              {/* Two Feature Highlights (matching screenshot placement above paragraph) */}
              <div className="grid sm:grid-cols-2 gap-6 mb-7">
                <div className="group flex items-start gap-4 p-3 -ml-3 rounded-xl hover:bg-[#fef6e6]/60 dark:hover:bg-white/5 transition-colors">
                  <div className="w-14 h-14 rounded-xl bg-[#fef6e6] dark:bg-white/10 flex items-center justify-center text-[#f7a400] shrink-0 transition-transform duration-300 group-hover:scale-110">
                    <Target className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-lg text-[#14176c] dark:text-white mb-1">
                      Business Solutions
                    </h4>
                    <p className="text-sm text-[#3e4073] dark:text-slate-400 leading-snug">
                      Tailored strategic frameworks built for measurable ROI.
                    </p>
                  </div>
                </div>

                <div className="group flex items-start gap-4 p-3 -ml-3 rounded-xl hover:bg-[#fef6e6]/60 dark:hover:bg-white/5 transition-colors">
                  <div className="w-14 h-14 rounded-xl bg-[#fef6e6] dark:bg-white/10 flex items-center justify-center text-[#f7a400] shrink-0 transition-transform duration-300 group-hover:scale-110">
                    <Presentation className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-lg text-[#14176c] dark:text-white mb-1">
                      Quality Services
                    </h4>
                    <p className="text-sm text-[#3e4073] dark:text-slate-400 leading-snug">
                      Dedicated senior advisors supporting every milestone.
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-[#3e4073] dark:text-slate-300 leading-relaxed mb-8 max-w-xl">
                We successfully cope with tasks of varying complexity, provide
                long-term guarantees and regularly master new Practice Area
                technologies. Our portfolio includes dozens of successfully
                completed projects.
              </p>

              {/* CEO Avatar + Signature + READ MORE Button */}
              <div className="flex flex-wrap items-center gap-6 sm:gap-8">
                <div className="flex items-center gap-3.5">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#f7a400]/40 shrink-0">
                    <Image
                      src="/images/hero-consulting.jpg"
                      alt="Martinaze, CEO"
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    {/* Handwritten Signature SVG */}
                    <svg
                      className="w-24 h-6 text-[#14176c] dark:text-slate-200 mb-0.5"
                      viewBox="0 0 120 30"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 24 C12 8, 18 6, 20 20 C22 10, 30 8, 32 19 C36 12, 42 12, 45 18 C50 10, 56 18, 62 15 C68 12, 74 20, 82 14 C88 10, 96 18, 114 13"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                      />
                    </svg>
                    <p className="text-sm font-bold text-[#14176c] dark:text-white">
                      Martinaze{" "}
                      <span className="font-normal text-[#3e4073] dark:text-slate-300">
                        , CEO
                      </span>
                    </p>
                  </div>
                </div>

                <a
                  href="#services"
                  className="group inline-flex items-center gap-2.5 bg-[#f7a400] hover:bg-[#e19500] text-white font-bold text-xs uppercase tracking-wider px-7 py-4 rounded-md shadow-lg shadow-[#f7a400]/25 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>READ MORE</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
