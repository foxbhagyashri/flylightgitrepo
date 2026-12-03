"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  ChevronDown,
  ShieldCheck,
  Umbrella,
  CheckCircle2,
  ArrowRight,
  FileText,
  Download,
  Calendar,
  PhoneCall,
  Send,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const serviceCategories = [
  { name: "Investment Planning", active: true },
  { name: "Strategic Marketing", active: false },
  { name: "Insights & Analytics", active: false },
  { name: "Business Consulting", active: false },
  { name: "Corporate Finance", active: false },
  { name: "Risk Management", active: false },
];

const latestPosts = [
  {
    title: "Strategic capital planning for high-growth teams",
    date: "Oct 21, 2025",
    image: "/images/about-team.jpg",
  },
  {
    title: "How to optimize quarterly cash flow & reserves",
    date: "Nov 04, 2025",
    image: "/images/choose-consulting.jpg",
  },
  {
    title: "Modern risk governance for global enterprises",
    date: "Nov 18, 2025",
    image: "/images/team-consulting.jpg",
  },
];

const faqs = [
  {
    q: "How do you tailor investment planning to our business stage?",
    a: "We begin with a comprehensive audit of your cash flow, balance sheet, and growth targets, then design a custom capital allocation roadmap aligned with your risk tolerance.",
  },
  {
    q: "What deliverables are included in an advisory engagement?",
    a: "You receive executive financial models, quarterly KPI dashboards, scenario stress-tests, and bi-weekly strategy reviews with our senior partners.",
  },
  {
    q: "How quickly can your consulting team onboard?",
    a: "Our dedicated advisory squad typically completes discovery within 5 business days and begins executing high-impact initiatives in week two.",
  },
];

export default function ServiceDetailsPage() {
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb Area */}
        <section className="relative py-20 lg:py-24 bg-[#ecf6fa] dark:bg-[#0e104b] overflow-hidden border-b border-slate-200/70 dark:border-white/10">
          <Image
            src="/images/choose-consulting.jpg"
            alt="Apexa Service Details"
            fill
            className="object-cover opacity-10"
          />
          <div
            className="hidden md:block absolute -left-16 -bottom-16 w-56 h-56 rounded-full border-[24px] border-[#14176c]/[0.06] dark:border-white/[0.05] pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="hidden md:block absolute right-12 top-10 w-16 h-16 rounded-full bg-[#f7a400]/20 animate-float-slow pointer-events-none"
            aria-hidden="true"
          />

          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 relative z-10">
            <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-[#14176c] dark:text-white mb-3">
              Service Details
            </h1>
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-sm font-semibold"
            >
              <Link
                href="/"
                className="text-[#3e4073] dark:text-slate-300 hover:text-[#f7a400] transition-colors"
              >
                Home
              </Link>
              <ChevronRight className="w-4 h-4 text-[#f7a400]" />
              <Link
                href="/#services"
                className="text-[#3e4073] dark:text-slate-300 hover:text-[#f7a400] transition-colors"
              >
                Services
              </Link>
              <ChevronRight className="w-4 h-4 text-[#f7a400]" />
              <span className="text-[#f7a400]">Service Details</span>
            </nav>
          </div>
        </section>

        {/* Service Details Main + Sidebar */}
        <section className="py-20 lg:py-28 bg-white dark:bg-[#0b0c39]">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Main Content (8 cols) */}
              <div className="lg:col-span-8 space-y-10">
                {/* Featured Image */}
                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/choose-consulting.jpg"
                    alt="Modern Business Investment Planning"
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Title & Overview */}
                <div>
                  <h2 className="font-heading text-3xl sm:text-[38px] font-bold text-[#14176c] dark:text-white leading-tight mb-4">
                    Modern Business Investment Planning
                  </h2>
                  <p className="text-[#3e4073] dark:text-slate-300 leading-relaxed mb-4">
                    When an unknown printer took a galley of type and scrambled it
                    to make a type specimen book, it survived not only five
                    centuries, but also the leap into modern corporate strategy.
                    Our investment planning framework helps leadership teams
                    allocate capital with precision and clarity.
                  </p>
                  <p className="text-[#3e4073] dark:text-slate-300 leading-relaxed">
                    We analyze market volatility, working capital efficiency,
                    and multi-year expansion models so your organization can
                    scale sustainably while protecting downside risk.
                  </p>
                </div>

                {/* Two Feature Highlights: Extend Coverage & Modern Insurance */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="bg-[#f8fafc] dark:bg-[#14176c] rounded-2xl p-7 border border-slate-100 dark:border-white/10 flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-[#fef6e6] dark:bg-white/10 flex items-center justify-center text-[#f7a400] shrink-0">
                      <ShieldCheck className="w-7 h-7" />
                    </div>
                    <div>
                      <h4 className="font-heading text-xl font-bold text-[#14176c] dark:text-white mb-2">
                        Extend Coverage
                      </h4>
                      <p className="text-sm text-[#3e4073] dark:text-slate-300 leading-relaxed">
                        Comprehensive portfolio protection and multi-market
                        hedging tailored to enterprise operations.
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#f8fafc] dark:bg-[#14176c] rounded-2xl p-7 border border-slate-100 dark:border-white/10 flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-[#ecf6fa] dark:bg-white/10 flex items-center justify-center text-[#14176c] dark:text-[#f7a400] shrink-0">
                      <Umbrella className="w-7 h-7" />
                    </div>
                    <div>
                      <h4 className="font-heading text-xl font-bold text-[#14176c] dark:text-white mb-2">
                        Modern Insurance
                      </h4>
                      <p className="text-sm text-[#3e4073] dark:text-slate-300 leading-relaxed">
                        Proactive risk transfer structures that safeguard
                        executive assets and long-term liquidity.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Secondary Split Block */}
                <div className="grid md:grid-cols-12 gap-8 items-center bg-[#ecf6fa]/60 dark:bg-[#14176c]/60 rounded-2xl p-6 sm:p-8">
                  <div className="md:col-span-5 relative aspect-[4/4.2] rounded-xl overflow-hidden shadow-md">
                    <Image
                      src="/images/about-team.jpg"
                      alt="Raise capital faster"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="md:col-span-7">
                    <h4 className="font-heading text-2xl font-bold text-[#14176c] dark:text-white leading-snug mb-3">
                      Raise capital faster &amp; negotiate on your own terms
                    </h4>
                    <p className="text-sm text-[#3e4073] dark:text-slate-300 leading-relaxed mb-5">
                      Equip your board with institutional-grade financial
                      projections, valuation benchmarks, and investor-ready
                      narratives.
                    </p>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {[
                        "100% Better Results",
                        "Valuable Ideas",
                        "Budget Friendly Model",
                        "Happy Enterprise Clients",
                      ].map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 text-sm font-semibold text-[#14176c] dark:text-slate-200"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#f7a400] shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* FAQ Accordion */}
                <div className="space-y-4">
                  <h3 className="font-heading text-2xl font-bold text-[#14176c] dark:text-white mb-4">
                    Frequently Asked Questions
                  </h3>
                  {faqs.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={faq.q}
                        className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#14176c] overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          className="w-full px-6 py-4 flex items-center justify-between text-left font-heading font-bold text-[#14176c] dark:text-white cursor-pointer"
                        >
                          <span>{faq.q}</span>
                          <ChevronDown
                            className={`w-5 h-5 text-[#f7a400] transition-transform duration-200 shrink-0 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-6 pb-5 text-sm text-[#3e4073] dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-white/10 pt-4">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Sidebar (4 cols) */}
              <aside className="lg:col-span-4 space-y-8">
                {/* Service Categories */}
                <div className="bg-[#f8fafc] dark:bg-[#14176c] rounded-2xl p-7 border border-slate-100 dark:border-white/10">
                  <h4 className="font-heading text-xl font-bold text-[#14176c] dark:text-white mb-5">
                    Our Services
                  </h4>
                  <ul className="space-y-2.5">
                    {serviceCategories.map((cat) => (
                      <li key={cat.name}>
                        <Link
                          href="/services-details"
                          className={`flex items-center justify-between px-4 py-3.5 rounded-lg text-sm font-semibold transition-colors ${
                            cat.active
                              ? "bg-[#f7a400] text-white shadow-sm"
                              : "bg-white dark:bg-[#0b0c39] text-[#14176c] dark:text-slate-200 hover:bg-[#14176c] hover:text-white"
                          }`}
                        >
                          <span>{cat.name}</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Brochure Card */}
                <div className="bg-[#f8fafc] dark:bg-[#14176c] rounded-2xl p-7 border border-slate-100 dark:border-white/10">
                  <h4 className="font-heading text-xl font-bold text-[#14176c] dark:text-white mb-5">
                    Brochure
                  </h4>
                  <p className="text-sm text-[#3e4073] dark:text-slate-300 mb-5">
                    Download our 2026 corporate advisory brochure for detailed
                    case studies and pricing tiers.
                  </p>
                  <div className="space-y-3">
                    <a
                      href="#newsletter"
                      className="flex items-center justify-between bg-[#14176c] hover:bg-[#f7a400] text-white px-4 py-3.5 rounded-lg text-sm font-semibold transition-colors"
                    >
                      <span className="flex items-center gap-2.5">
                        <FileText className="w-4 h-4" />
                        PDF. Download
                      </span>
                      <Download className="w-4 h-4" />
                    </a>
                    <a
                      href="#newsletter"
                      className="flex items-center justify-between bg-white dark:bg-[#0b0c39] hover:bg-[#f7a400] text-[#14176c] dark:text-white hover:text-white px-4 py-3.5 rounded-lg text-sm font-semibold border border-slate-200 dark:border-white/15 transition-colors"
                    >
                      <span className="flex items-center gap-2.5">
                        <FileText className="w-4 h-4" />
                        DOC. Download
                      </span>
                      <Download className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Latest Posts */}
                <div className="bg-[#f8fafc] dark:bg-[#14176c] rounded-2xl p-7 border border-slate-100 dark:border-white/10">
                  <h4 className="font-heading text-xl font-bold text-[#14176c] dark:text-white mb-5">
                    Latest Posts
                  </h4>
                  <div className="space-y-5">
                    {latestPosts.map((post) => (
                      <Link
                        key={post.title}
                        href="/#blog"
                        className="flex items-center gap-4 group"
                      >
                        <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0">
                          <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <span className="flex items-center gap-1.5 text-xs text-[#f7a400] font-semibold mb-1">
                            <Calendar className="w-3 h-3" />
                            {post.date}
                          </span>
                          <h5 className="font-heading text-sm font-bold text-[#14176c] dark:text-white group-hover:text-[#f7a400] transition-colors line-clamp-2">
                            {post.title}
                          </h5>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Help Contact Card */}
                <div className="bg-[#14176c] text-white rounded-2xl p-8 text-center relative overflow-hidden">
                  <div className="w-14 h-14 rounded-full bg-[#f7a400] text-white flex items-center justify-center mx-auto mb-5 shadow-lg">
                    <PhoneCall className="w-6 h-6" />
                  </div>
                  <h2 className="font-heading text-2xl font-bold mb-3">
                    If You Need Any Help Contact With Us
                  </h2>
                  <p className="text-sm text-slate-300 mb-6">
                    Speak directly with a senior financial advisor today.
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-[#f7a400] hover:bg-[#e19500] text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-md transition-colors"
                  >
                    <span>CONTACT US</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Subscribe Newsletter Banner */}
        <section
          id="newsletter"
          className="py-16 bg-[#f7a400] text-white relative overflow-hidden"
        >
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center justify-between gap-8">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white max-w-lg text-center lg:text-left">
              Subscribe Newsletter For Latest Updates
            </h2>

            {newsletterSubscribed ? (
              <div className="bg-white text-[#14176c] font-semibold px-6 py-3.5 rounded-lg flex items-center gap-2 shadow-md">
                <CheckCircle2 className="w-5 h-5 text-[#f7a400]" />
                <span>Thank you for subscribing!</span>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setNewsletterSubscribed(true);
                }}
                className="flex w-full max-w-md bg-white rounded-lg p-1.5 shadow-lg"
              >
                <input
                  type="email"
                  required
                  placeholder="Enter your email address..."
                  className="flex-1 px-4 py-2.5 text-sm text-[#14176c] placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#14176c] hover:bg-[#0e104b] text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-md inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>SUBSCRIBE</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
