import React from "react";
import Image from "next/image";
import { ArrowRight, ArrowDown } from "lucide-react";
import {
  LinkedinIcon,
  FacebookIcon,
  InstagramIcon,
  TwitterIcon,
} from "./SocialIcons";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#eef1f6] dark:bg-[#0b0c39] min-h-[640px] lg:min-h-[720px] flex items-center"
    >
      {/* Right-aligned Background Hero Photo with smooth left-to-right fade */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="relative w-full h-full">
          <Image
            src="/images/hero-consulting.jpg"
            alt="Business consulting experts discussing strategy"
            fill
            priority
            className="object-cover object-right md:object-center opacity-35 md:opacity-100"
          />
          {/* Gradient overlay to blend photo cleanly into left light-grey canvas */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#eef1f6] via-[#eef1f6]/92 to-transparent dark:from-[#0b0c39] dark:via-[#0b0c39]/90 dark:to-[#0b0c39]/25" />
        </div>
      </div>

      {/* Subtle Pie-Chart Watermark Shape Bottom-Left (matching screenshot) */}
      <svg
        className="absolute -bottom-12 left-6 w-72 h-72 text-[#14176c]/[0.05] dark:text-white/[0.04] pointer-events-none"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="1.5" />
        <path d="M100 12V100H188" stroke="currentColor" strokeWidth="1.5" />
        <path d="M100 100L40 165" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="100" cy="100" r="46" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
      </svg>

      {/* Left Vertical Social Bar */}
      <div className="hidden xl:flex flex-col items-center gap-4 absolute left-5 top-1/2 -translate-y-1/2 z-20">
        <span className="text-[11px] font-bold tracking-[0.22em] text-[#14176c] dark:text-slate-300 uppercase [writing-mode:vertical-rl] rotate-180">
          FOLLOW US
        </span>
        <span className="w-px h-8 bg-[#14176c]/25 dark:bg-white/25" />
        <div className="flex flex-col gap-3 text-[#14176c] dark:text-slate-300">
          {[
            { Icon: LinkedinIcon, label: "LinkedIn" },
            { Icon: FacebookIcon, label: "Facebook" },
            { Icon: InstagramIcon, label: "Instagram" },
            { Icon: TwitterIcon, label: "Twitter" },
          ].map(({ Icon, label }) => (
            <a
              key={label}
              href="#contact"
              aria-label={label}
              className="hover:text-[#f7a400] transition-colors"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>

      {/* Right Vertical Scroll Down Indicator */}
      <a
        href="#about"
        className="hidden xl:flex flex-col items-center gap-3 absolute right-6 bottom-12 z-20 group"
      >
        <span className="text-xs font-semibold tracking-widest text-[#14176c] dark:text-slate-200 [writing-mode:vertical-rl] group-hover:text-[#f7a400] transition-colors">
          Scroll Down
        </span>
        <span className="w-8 h-8 rounded-full border border-[#14176c]/25 dark:border-white/25 flex items-center justify-center text-[#14176c] dark:text-white group-hover:bg-[#f7a400] group-hover:border-[#f7a400] group-hover:text-white transition-all">
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </span>
      </a>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 xl:pl-16 w-full py-20 lg:py-28">
        <div className="max-w-xl relative">
          {/* Decorative Zigzag Wave (matching screenshot) */}
          <svg
            className="hidden sm:block absolute -top-2 right-12 w-14 h-5 text-[#14176c] dark:text-[#f7a400] animate-float-slow"
            viewBox="0 0 64 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 13L10 3L18 13L26 3L34 13L42 3L50 13L58 3"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <p className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#f7a400] mb-4">
            WE ARE EXPERT IN THIS FIELD
          </p>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-[62px] font-extrabold text-[#14176c] dark:text-white leading-[1.1] tracking-tight mb-6">
            Business Consulting
            <span className="block mt-1">All Solutions</span>
          </h1>

          <p className="text-base sm:text-[17px] text-[#3e4073] dark:text-slate-300 leading-relaxed mb-9 max-w-lg">
            Apexa Helps You To Convert Your Data Into A Strategic Asset And Get
            Business Insights. Apexa Helps You To Convert Your Data Into Asset
            And Get Top-Notch Business Insights.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#about"
              className="inline-flex items-center gap-2.5 bg-[#f7a400] hover:bg-[#e19500] text-white font-bold text-xs uppercase tracking-wider px-7 py-4 rounded-md shadow-lg shadow-[#f7a400]/25 transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>READ MORE</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
