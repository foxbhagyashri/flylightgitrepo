"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Share2,
  Star,
  Quote,
} from "lucide-react";
import { FacebookIcon, TwitterIcon, LinkedinIcon } from "./SocialIcons";

const teamMembers = [
  {
    name: "Jone Cooper",
    role: "Finance Advisor",
    image: "/images/hero-consulting.jpg",
  },
  {
    name: "Eleanor Pena",
    role: "Finance Advisor",
    image: "/images/about-team.jpg",
  },
  {
    name: "Floyd Miles",
    role: "Finance Advisor",
    image: "/images/choose-consulting.jpg",
  },
  {
    name: "Ralph Edwards",
    role: "Finance Advisor",
    image: "/images/team-consulting.jpg",
  },
];

const testimonials = [
  {
    name: "Mr.Robey Alexa",
    role: "CEO, Apexa Agency",
    rating: 4,
    image: "/images/hero-consulting.jpg",
    quote:
      "Apexa transformed how our leadership team interprets quarterly financial telemetry. Their strategic roadmap helped us expand into three new markets within twelve months.",
  },
  {
    name: "Sarah Jenkins",
    role: "VP of Operations, Norstar",
    rating: 5,
    image: "/images/about-team.jpg",
    quote:
      "Their consultants didn't just hand us a slide deck—they embedded with our finance and analytics teams to deliver measurable cost reductions and faster reporting.",
  },
  {
    name: "David Chen",
    role: "Managing Partner, QuantumBi",
    rating: 5,
    image: "/images/choose-consulting.jpg",
    quote:
      "From investment planning to risk governance, Apexa consistently delivers clarity and world-class execution. Truly a trusted long-term partner.",
  },
  {
    name: "Elena Rostova",
    role: "CFO, StratCorp Global",
    rating: 5,
    image: "/images/team-consulting.jpg",
    quote:
      "Working with Apexa gave our board complete confidence in our multi-region expansion model and capital allocation strategy.",
  },
];

export default function TeamAndTestimonialsSection() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const current = testimonials[activeTestimonial];

  return (
    <>
      {/* Team Section */}
      <section
        id="team"
        className="py-20 lg:py-28 bg-white dark:bg-[#0e104b]"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
          {/* Split Header (matching screenshot) */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-lg">
              <p className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#f7a400] mb-3">
                MEET OUR TEAM
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#14176c] dark:text-white leading-[1.18]">
                Financial Expertise You Can Trust
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#3e4073] dark:text-slate-300 max-w-md leading-relaxed">
              Our power of choice is untrammelled and when nothing prevents
              being able to do what we like best every pleasure.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="group bg-white dark:bg-[#14176c] rounded-2xl p-3 pb-6 shadow-sm hover:shadow-xl border border-slate-100 dark:border-white/10 transition-all duration-300 hover:-translate-y-1.5"
              >
                <div className="relative aspect-[4/4.2] rounded-xl overflow-hidden bg-[#edf4fb] dark:bg-[#191d88]/40">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Top-Right Share Button + Hover Social Stack */}
                  <div className="absolute top-3.5 right-3.5 flex flex-col items-center gap-2">
                    <button
                      type="button"
                      aria-label={`Share ${member.name} profile`}
                      className="w-10 h-10 rounded-full bg-white text-[#14176c] group-hover:bg-[#f7a400] group-hover:text-white shadow-md flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                    <div className="flex flex-col gap-1.5 opacity-0 -translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300">
                      {[FacebookIcon, TwitterIcon, LinkedinIcon].map(
                        (Icon, idx) => (
                          <a
                            key={idx}
                            href="#contact"
                            aria-label="Team social link"
                            className="w-9 h-9 rounded-full bg-white text-[#14176c] hover:bg-[#14176c] hover:text-white shadow-md flex items-center justify-center transition-colors"
                          >
                            <Icon className="w-3.5 h-3.5" />
                          </a>
                        )
                      )}
                    </div>
                  </div>
                </div>

                {/* Left-Aligned Name & Amber Role */}
                <div className="px-3 pt-5 text-left">
                  <h4 className="font-heading text-xl font-bold text-[#14176c] dark:text-white group-hover:text-[#f7a400] transition-colors">
                    {member.name}
                  </h4>
                  <p className="text-sm font-medium text-[#f7a400] mt-1">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consulting Trust Banner + Testimonials */}
      <section
        id="testimonials"
        className="pb-20 lg:pb-28 bg-[#fefbf3] dark:bg-[#0b0c39] relative"
      >
        {/* Top White Half-Backdrop Behind the Overlapping 40+ Banner */}
        <div
          className="bg-white dark:bg-[#0e104b] pt-4 pb-24"
          aria-hidden="true"
        />

        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 -mt-24 relative z-10">
          {/* 40+ Trusted Banner (matching screenshot) */}
          <div className="rounded-2xl overflow-hidden shadow-2xl mb-16 lg:mb-20 grid lg:grid-cols-12 bg-[#14176c]">
            {/* Left Navy Content Side */}
            <div className="lg:col-span-8 p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8 relative overflow-hidden">
              {/* Subtle Wavy Contour Lines Bottom-Left */}
              <svg
                className="absolute bottom-0 left-0 w-72 h-40 text-white/[0.08] pointer-events-none"
                viewBox="0 0 280 140"
                fill="none"
                aria-hidden="true"
              >
                {[0, 12, 24, 36, 48].map((offset) => (
                  <path
                    key={offset}
                    d={`M-20 ${25 + offset} C 60 ${5 + offset}, 130 ${105 + offset}, 250 ${75 + offset}`}
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                ))}
              </svg>

              {/* Amber 40+ Badge */}
              <div className="relative z-10 w-28 h-28 rounded-lg bg-[#f7a400] text-white flex flex-col items-center justify-center text-center shrink-0 shadow-lg px-2">
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold leading-none">
                  40+
                </h2>
                <span className="text-xs font-semibold leading-tight mt-1.5">
                  Consulting
                  <br />
                  farm
                </span>
              </div>

              {/* White Title & Description */}
              <div className="relative z-10">
                <h2 className="font-heading text-2xl sm:text-[28px] font-bold text-white leading-snug">
                  Trusted , Happy &amp; Satisfied Businesses
                </h2>
                <p className="text-sm sm:text-base text-slate-200 mt-2.5 leading-relaxed max-w-xl">
                  When you work with HR Solutions, you get the best. We provide
                  adaptable solutions that allow you to be a part of the entire
                  process
                </p>
              </div>
            </div>

            {/* Right Edge-to-Edge Team Photo */}
            <div className="lg:col-span-4 relative min-h-[200px] lg:min-h-full">
              <Image
                src="/images/about-team.jpg"
                alt="Happy business consulting clients"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Interactive Testimonial Showcase (matching screenshot) */}
          <div className="grid lg:grid-cols-12 gap-12 items-center pt-4">
            {/* Left Portrait + Decorative Blob, Rings, Dots, Waves */}
            <div className="lg:col-span-5 flex justify-center relative">
              <div className="relative w-full max-w-[380px] aspect-[4/4.3] flex items-center justify-center">
                {/* Soft Organic Cream Blob Behind Portrait */}
                <div
                  className="absolute inset-4 bg-[#f5ede0] dark:bg-[#14176c]/60 rounded-[46%_54%_60%_40%/48%_44%_56%_52%]"
                  aria-hidden="true"
                />

                {/* Top-Left Overlapping Amber Ovals */}
                <div
                  className="absolute top-6 left-2 w-16 h-16 pointer-events-none animate-float-slow"
                  aria-hidden="true"
                >
                  <span className="block w-12 h-6 rounded-full border-2 border-[#f7a400] rotate-45" />
                  <span className="block w-12 h-6 rounded-full border-2 border-[#f7a400] rotate-45 -mt-3 ml-2" />
                  <span className="block w-12 h-6 rounded-full border-2 border-[#f7a400] rotate-45 -mt-3 ml-4" />
                </div>

                {/* Bottom-Left Navy Dot Matrix */}
                <div
                  className="grid grid-cols-6 gap-2 absolute bottom-8 left-2 opacity-70 pointer-events-none"
                  aria-hidden="true"
                >
                  {Array.from({ length: 30 }).map((_, i) => (
                    <span
                      key={i}
                      className="w-1 h-1 rounded-full bg-[#14176c] dark:bg-[#f7a400]"
                    />
                  ))}
                </div>

                {/* Portrait Image */}
                <div className="relative z-10 w-[76%] h-[88%] rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src={current.image}
                    alt={current.name}
                    fill
                    className="object-cover object-top transition-all duration-500"
                  />
                </div>

                {/* Bottom-Right Triple Amber Zigzag Waves */}
                <svg
                  className="absolute bottom-8 -right-2 w-24 h-12 text-[#f7a400] z-20 animate-float-slow pointer-events-none"
                  viewBox="0 0 96 44"
                  fill="none"
                  aria-hidden="true"
                >
                  {[0, 11, 22].map((y) => (
                    <path
                      key={y}
                      d={`M2 ${10 + y}L10 ${3 + y}L18 ${10 + y}L26 ${3 + y}L34 ${10 + y}L42 ${3 + y}L50 ${10 + y}L58 ${3 + y}L66 ${10 + y}L74 ${3 + y}L82 ${10 + y}`}
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ))}
                </svg>
              </div>
            </div>

            {/* Right Quote, Stars, Amber Quote Bubble & 4 Avatar Switcher */}
            <div className="lg:col-span-7 relative">
              <div className="flex items-start justify-between gap-6">
                <div className="max-w-xl">
                  <h4 className="font-heading text-2xl font-bold text-[#14176c] dark:text-white">
                    {current.name}
                  </h4>
                  <p className="text-sm text-[#3e4073] dark:text-slate-300 mt-0.5 mb-3">
                    {current.role}
                  </p>

                  {/* 5-Star Rating */}
                  <div className="flex items-center gap-1 mb-5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < current.rating
                          ? "text-[#f7a400] fill-[#f7a400]"
                          : "text-slate-300 dark:text-slate-600 fill-slate-300 dark:fill-slate-600"
                          }`}
                      />
                    ))}
                  </div>

                  {/* Italicized Quote */}
                  <p className="italic text-base sm:text-lg text-[#3e4073] dark:text-slate-200 leading-relaxed mb-8">
                    &ldquo; {current.quote} &rdquo;
                  </p>

                  {/* 4 Circular Client Avatar Switcher */}
                  <div className="flex items-center gap-3.5">
                    {testimonials.map((item, idx) => {
                      const isActive = idx === activeTestimonial;
                      return (
                        <button
                          key={item.name}
                          type="button"
                          onClick={() => setActiveTestimonial(idx)}
                          aria-label={`View testimonial from ${item.name}`}
                          className={`relative w-12 h-12 rounded-full overflow-hidden border-2 transition-all duration-300 cursor-pointer ${isActive
                            ? "border-[#f7a400] scale-110 shadow-md grayscale-0"
                            : "border-transparent grayscale opacity-75 hover:opacity-100 hover:grayscale-0"
                            }`}
                        >
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover object-top"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right Amber Quote Speech Bubble */}
                <div className="hidden sm:flex w-16 h-16 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-none bg-[#f7a400] text-white items-center justify-center shrink-0 shadow-lg mt-12">
                  <Quote className="w-7 h-7 fill-current" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
