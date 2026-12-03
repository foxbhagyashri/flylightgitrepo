"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  TrendingUp,
  FileSpreadsheet,
  PieChart,
  Lightbulb,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    title: "Strategic marketing",
    description:
      "Accelerate brand authority and growth with data-backed go-to-market campaigns.",
    image: "/images/about-team.jpg",
    icon: TrendingUp,
  },
  {
    title: "Investment Planning",
    description:
      "Optimize capital allocation, portfolio diversification, and risk-adjusted returns.",
    image: "/images/choose-consulting.jpg",
    icon: FileSpreadsheet,
  },
  {
    title: "Insights & analytics",
    description:
      "Transform raw enterprise telemetry into actionable executive dashboards and forecasts.",
    image: "/images/team-consulting.jpg",
    icon: PieChart,
  },
  {
    title: "Business consulting",
    description:
      "Restructure operations, streamline workflows, and unlock sustainable enterprise growth.",
    image: "/images/hero-consulting.jpg",
    icon: Lightbulb,
  },
];

export default function ServicesSection() {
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
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-20 lg:py-28 bg-[#f3f7fa] dark:bg-[#0e104b] relative overflow-hidden"
    >
      {/* Subtle Diagonal Geometric Ribbons in Background (matching screenshot) */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden opacity-60 dark:opacity-15"
        aria-hidden="true"
      >
        <div className="absolute -left-24 top-10 w-[520px] h-44 bg-[#e4eff7] dark:bg-[#191d88] -rotate-45" />
        <div className="absolute -right-24 top-10 w-[520px] h-44 bg-[#e4eff7] dark:bg-[#191d88] rotate-45" />
      </div>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 relative z-10">
        {/* Centered Section Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-14 transition-all duration-700 ease-out ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
        >
          <p className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#f7a400] mb-3">
            WHAT WE OFFER
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#14176c] dark:text-white leading-[1.18]">
            We Offer An Effective Wide Area Business solutions
          </h2>
        </div>

        {/* 4 Service Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                style={{ transitionDelay: `${index * 100}ms` }}
                className={`group bg-white dark:bg-[#14176c] rounded-2xl p-3 pb-7 shadow-sm hover:shadow-xl border border-slate-100/80 dark:border-white/10 transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-between ${inView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
                  }`}
              >
                <div>
                  {/* Top Image */}
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-200">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Overlapping Circular Icon Badge */}
                  <div className="relative z-10 -mt-8 ml-4 w-16 h-16 rounded-full bg-white dark:bg-[#0e104b] shadow-md border border-slate-100 dark:border-white/10 flex items-center justify-center text-[#14176c] dark:text-[#f7a400] group-hover:bg-[#f7a400] group-hover:text-white transition-all duration-300 group-hover:scale-105">
                    <Icon className="w-7 h-7 stroke-[1.75]" />
                  </div>

                  {/* Card Content */}
                  <div className="px-4 pt-4">
                    <h4 className="font-heading text-xl font-bold text-[#14176c] dark:text-white mb-2.5 group-hover:text-[#f7a400] transition-colors">
                      {service.title}
                    </h4>

                    <p className="text-sm text-[#3e4073] dark:text-slate-300 leading-relaxed mb-6">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="px-4">
                  <Link
                    href="/services-details"
                    className="inline-flex items-center gap-2 bg-[#ecf6fa] dark:bg-white/10 hover:bg-[#f7a400] text-[#14176c] dark:text-white hover:text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-md transition-colors duration-200"
                  >
                    <span>READ MORE</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
