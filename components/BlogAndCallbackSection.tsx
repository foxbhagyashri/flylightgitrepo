"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Calendar, User, ArrowRight, CheckCircle2 } from "lucide-react";

const blogPosts = [
  {
    category: "Business",
    date: "Oct 21, 2025",
    author: "Admin",
    title: "Marketing your business during an economic downturn nowadays",
    image: "/images/about-team.jpg",
  },
  {
    category: "Finance",
    date: "Nov 04, 2025",
    author: "Martinaze",
    title: "How data-driven capital allocation accelerates enterprise ROI",
    image: "/images/choose-consulting.jpg",
  },
  {
    category: "Strategy",
    date: "Nov 18, 2025",
    author: "Eleanor Pena",
    title: "Building resilient global supply chains for 2026 and beyond",
    image: "/images/team-consulting.jpg",
  },
];

export default function BlogAndCallbackSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <>
      {/* Blog Section */}
      <section
        id="blog"
        className="py-20 lg:py-28 bg-[#ecf6fa]/60 dark:bg-[#0e104b]"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#f7a400] mb-3">
              OUR BLOG UPDATE
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#14176c] dark:text-white leading-[1.18]">
              Featured News And Insights
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {blogPosts.map((post) => (
              <article
                key={post.title}
                className="group bg-white dark:bg-[#14176c] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-100 dark:border-white/10 transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 bg-[#f7a400] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md">
                    {post.category}
                  </span>
                </div>

                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-4 text-xs text-[#3e4073] dark:text-slate-300 mb-3">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#f7a400]" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[#f7a400]" />
                        By {post.author}
                      </span>
                    </div>

                    <h3 className="font-heading text-xl font-bold text-[#14176c] dark:text-white leading-snug mb-5 group-hover:text-[#f7a400] transition-colors">
                      {post.title}
                    </h3>
                  </div>

                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#14176c] dark:text-white group-hover:text-[#f7a400] transition-colors"
                  >
                    <span>READ MORE</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Request A Call Back Section */}
      {/* <section
        id="contact"
        className="py-16 lg:py-20 bg-[#14176c] text-white relative overflow-hidden"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#f7a400] mb-2">
                GET IN TOUCH
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-3">
                Request A Call Back
              </h2>
              <p className="text-slate-300 text-sm sm:text-base">
                Ever find yourself staring at your computer screen with a good
                consulting slogan to come to mind? Our senior advisors are ready
                to help.
              </p>
            </div>

            <div className="lg:col-span-7">
              {submitted ? (
                <div className="bg-white/10 border border-[#f7a400] rounded-xl p-6 flex items-center gap-4 text-white">
                  <CheckCircle2 className="w-7 h-7 text-[#f7a400] shrink-0" />
                  <div>
                    <p className="font-heading font-bold text-lg">
                      Thank you! Request received.
                    </p>
                    <p className="text-sm text-slate-200">
                      One of our senior consultants will call you back within 24
                      hours.
                    </p>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="grid sm:grid-cols-3 gap-4"
                >
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    className="px-4 py-3.5 rounded-lg bg-white text-[#14176c] placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#f7a400]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="E-mail *"
                    className="px-4 py-3.5 rounded-lg bg-white text-[#14176c] placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#f7a400]"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone *"
                    className="px-4 py-3.5 rounded-lg bg-white text-[#14176c] placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#f7a400]"
                  />
                  <button
                    type="submit"
                    className="sm:col-span-3 md:col-span-1 bg-[#f7a400] hover:bg-[#e19500] text-white font-bold text-xs uppercase tracking-wider px-6 py-4 rounded-lg transition-colors cursor-pointer"
                  >
                    SUBMIT NOW
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section> */}
    </>
  );
}
