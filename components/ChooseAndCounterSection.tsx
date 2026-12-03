"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  BriefcaseBusiness,
  BarChart2,
  Trophy,
  Smile,
  Globe2,
  Clock,
} from "lucide-react";

const stats = [
  {
    target: 45,
    suffix: "+",
    label: "Successfully Completed Projects",
    icon: Trophy,
  },
  {
    target: 92,
    suffix: "K",
    label: "Satisfied 100% Our Clients",
    icon: Smile,
  },
  {
    target: 19,
    suffix: "+",
    label: "All Over The World We Are Available",
    icon: Globe2,
  },
  {
    target: 25,
    suffix: "+",
    label: "Years of Experiences To Run This Company",
    icon: Clock,
  },
];

const monthlyChartBars = [
  { label: "Jan", navyHeight: "48%", amberHeight: "70%" },
  { label: "Feb", navyHeight: "65%", amberHeight: "45%" },
  { label: "Mar", navyHeight: "82%", amberHeight: "62%" },
  { label: "Apl", navyHeight: "55%", amberHeight: "88%" },
  { label: "May", navyHeight: "76%", amberHeight: "58%" },
];

export default function ChooseAndCounterSection() {
  const counterRef = useRef<HTMLElement>(null);
  const [counts, setCounts] = useState<number[]>(stats.map(() => 0));
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const el = counterRef.current;
    if (!el || hasAnimated) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasAnimated(true);
          const duration = 1200;
          const start = performance.now();

          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCounts(stats.map((s) => Math.round(s.target * eased)));
            if (progress < 1) requestAnimationFrame(tick);
          };

          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <>
      {/* Why Choose Us Section */}
      <section
        id="choose"
        className="py-20 lg:py-28 bg-[#14176c] text-white relative overflow-hidden"
      >
        {/* Subtle Geometric Maze Line-Art Left Edge (matching screenshot) */}
        <svg
          className="absolute bottom-0 left-0 w-72 h-72 text-white/[0.06] pointer-events-none"
          viewBox="0 0 240 240"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0 40H120V120H40V200H180V80H220"
            stroke="currentColor"
            strokeWidth="12"
          />
          <path
            d="M0 100H80V160H140V40"
            stroke="currentColor"
            strokeWidth="10"
          />
        </svg>

        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Content (matching screenshot) */}
            <div className="lg:col-span-6">
              <p className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#f7a400] mb-3">
                WHY WE ARE THE BEST
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-[1.18] mb-5">
                We Offer Business Insight World Class Consulting
              </h2>
              <p className="text-slate-300 leading-relaxed mb-9 max-w-xl">
                We combine deep industry expertise with modern analytics to
                uncover hidden growth levers, mitigate operational risk, and
                deliver clarity at every executive decision point.
              </p>

              <div className="space-y-6">
                <div className="group flex items-start gap-5">
                  <div className="w-12 h-12 rounded-xl bg-white/[0.06] border border-white/10 text-[#f7a400] flex items-center justify-center shrink-0 group-hover:bg-[#f7a400] group-hover:text-white transition-colors duration-300">
                    <BriefcaseBusiness className="w-6 h-6 stroke-[1.75]" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-xl text-white mb-1.5">
                      Business Solutions
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed max-w-md">
                      End-to-end operational transformation and governance
                      frameworks built for resilience and scale.
                    </p>
                  </div>
                </div>

                <div className="group flex items-start gap-5">
                  <div className="w-12 h-12 rounded-xl bg-white/[0.06] border border-white/10 text-[#f7a400] flex items-center justify-center shrink-0 group-hover:bg-[#f7a400] group-hover:text-white transition-colors duration-300">
                    <BarChart2 className="w-6 h-6 stroke-[1.75]" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-xl text-white mb-1.5">
                      Market Analysis
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed max-w-md">
                      Real-time competitive benchmarking and predictive demand
                      modeling to keep you ahead of market shifts.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Image + Floating Monthly Bar Chart Card (matching screenshot) */}
            <div className="lg:col-span-6 relative pb-10 lg:pb-12">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] border border-white/10 ml-auto w-full lg:w-[92%]">
                <Image
                  src="/images/choose-consulting.jpg"
                  alt="Financial analysts reviewing business intelligence dashboards"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Dotted Matrix Under Chart Card */}
              <div className="hidden sm:grid grid-cols-6 gap-2.5 absolute -bottom-2 left-10 opacity-35 pointer-events-none">
                {Array.from({ length: 24 }).map((_, i) => (
                  <span
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-white"
                  />
                ))}
              </div>

              {/* Floating White Bar Chart Card Bottom-Left */}
              <div className="absolute bottom-2 left-0 sm:left-2 bg-white text-[#14176c] rounded-xl p-5 shadow-2xl w-[220px] sm:w-[240px] animate-float-slow">
                <div className="flex items-end justify-between h-24 gap-3 px-1">
                  {monthlyChartBars.map((bar) => (
                    <div
                      key={bar.label}
                      className="flex-1 flex flex-col items-center h-full justify-end gap-1.5"
                    >
                      <div className="w-full flex items-end justify-center gap-1 h-full">
                        <span
                          className="w-2 rounded-t-sm bg-[#14176c] transition-all duration-700"
                          style={{ height: bar.navyHeight }}
                        />
                        <span
                          className="w-2 rounded-t-sm bg-[#f7a400] transition-all duration-700"
                          style={{ height: bar.amberHeight }}
                        />
                      </div>
                      <span className="text-[10px] font-semibold text-[#3e4073]">
                        {bar.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Counter / Stats Bar (Warm Cream Background matching screenshot) */}
      <section
        ref={counterRef}
        className="py-16 lg:py-20 bg-[#fefbf3] dark:bg-[#0e104b] border-b border-amber-100/70 dark:border-white/10 relative overflow-hidden"
      >
        {/* Subtle Wavy Lines Left & Right */}
        <svg
          className="absolute left-0 top-0 h-full w-64 text-amber-200/40 dark:text-white/[0.04] pointer-events-none"
          viewBox="0 0 240 160"
          fill="none"
          aria-hidden="true"
        >
          {[0, 14, 28, 42].map((offset) => (
            <path
              key={offset}
              d={`M-20 ${30 + offset} C 60 ${10 + offset}, 120 ${120 + offset}, 220 ${90 + offset}`}
              stroke="currentColor"
              strokeWidth="1.2"
            />
          ))}
        </svg>

        {/* Top-Right Glowing Amber Gradient Orb (matching screenshot) */}
        <div
          className="hidden sm:block absolute top-6 right-12 w-7 h-7 rounded-full bg-gradient-to-br from-[#fbc658] to-[#f7a400] shadow-lg shadow-[#f7a400]/30 animate-float-slow pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="flex items-center gap-4 sm:gap-5 group"
                >
                  <div className="text-[#f7a400] shrink-0 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="w-11 h-11 sm:w-12 sm:h-12 stroke-[1.6]" />
                  </div>
                  <div>
                    <h2 className="font-heading text-3xl sm:text-[40px] font-extrabold text-[#14176c] dark:text-white leading-none">
                      {counts[idx]}
                      {stat.suffix}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#3e4073] dark:text-slate-300 mt-1.5 leading-snug max-w-[165px]">
                      {stat.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
