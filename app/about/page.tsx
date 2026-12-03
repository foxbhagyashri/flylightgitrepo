import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  CheckCircle2,
  BriefcaseBusiness,
  Landmark,
  BarChart2,
  ShieldCheck,
  ArrowRight,
  Share2,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  FacebookIcon,
  TwitterIcon,
  LinkedinIcon,
} from "@/components/SocialIcons";

const counterStats = [
  { value: "45+", label: "Successfully Completed Projects" },
  { value: "92K", label: "Satisfied 100% Our Clients" },
  { value: "19+", label: "All Over The World We Are Available" },
  { value: "25+", label: "Years Of Experiences To Run This Company" },
];

const teamMembers = [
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
  {
    name: "Eleanor Pena",
    role: "Finance Advisor",
    image: "/images/about-team.jpg",
  },
  {
    name: "Jone Cooper",
    role: "Finance Advisor",
    image: "/images/hero-consulting.jpg",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb Area */}
        <section className="relative py-20 lg:py-24 bg-[#ecf6fa] dark:bg-[#0e104b] overflow-hidden border-b border-slate-200/70 dark:border-white/10">
          <Image
            src="/images/team-consulting.jpg"
            alt="About Apexa Consulting"
            fill
            className="object-cover opacity-10"
          />
          {/* Decorative Geometric Shapes */}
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
              About Us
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
              <span className="text-[#f7a400]">About Us</span>
            </nav>
          </div>
        </section>

        {/* About Area Four */}
        <section className="py-20 lg:py-28 bg-white dark:bg-[#0b0c39] overflow-hidden">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left Layered Images + 15+ Experience Badge */}
              <div className="lg:col-span-6 relative">
                <div className="grid grid-cols-12 gap-4 items-end">
                  <div className="col-span-7 relative aspect-[3/4] rounded-2xl overflow-hidden shadow-xl">
                    <Image
                      src="/images/about-team.jpg"
                      alt="Apexa leadership collaboration"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="col-span-5 space-y-4">
                    <div className="bg-[#14176c] text-white rounded-2xl p-6 shadow-xl">
                      <h2 className="font-heading text-4xl font-extrabold text-[#f7a400] leading-none">
                        15+
                      </h2>
                      <p className="text-sm font-semibold mt-2 leading-snug">
                        Years Experience In Financial &amp; Business Consulting
                      </p>
                    </div>
                    <div className="relative aspect-[4/4.5] rounded-2xl overflow-hidden shadow-xl">
                      <Image
                        src="/images/choose-consulting.jpg"
                        alt="Data-driven consulting session"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Content */}
              <div className="lg:col-span-6">
                <p className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#f7a400] mb-3">
                  SIMPLY KNOW ABOUT
                </p>
                <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#14176c] dark:text-white leading-[1.18] mb-5">
                  We Help Organizations To Make Ultimate Businesses Growth
                  Success
                </h2>
                <p className="text-[#3e4073] dark:text-slate-300 leading-relaxed mb-8">
                  We successfully cope with tasks of varying complexity, provide
                  long-term guarantees and regularly master new technologies. Our
                  portfolio includes dozens of successfully completed projects for
                  global enterprises across finance, strategy, and operations.
                </p>

                <div className="grid sm:grid-cols-2 gap-6 mb-8 pb-8 border-b border-slate-100 dark:border-white/10">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#fef6e6] dark:bg-white/10 flex items-center justify-center text-[#f7a400] shrink-0">
                      <BriefcaseBusiness className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-lg text-[#14176c] dark:text-white mb-1">
                        Business Solutions
                      </h4>
                      <p className="text-sm text-[#3e4073] dark:text-slate-400">
                        Strategic frameworks built for measurable enterprise ROI.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#ecf6fa] dark:bg-white/10 flex items-center justify-center text-[#14176c] dark:text-[#f7a400] shrink-0">
                      <Landmark className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-lg text-[#14176c] dark:text-white mb-1">
                        Finance Planning
                      </h4>
                      <p className="text-sm text-[#3e4073] dark:text-slate-400">
                        Capital allocation and forecasting for resilient growth.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3 mb-8">
                  {[
                    "100% Better Results",
                    "Suspects Research & Audit",
                    "Budget & Risk Optimization",
                    "Dedicated Senior Advisors",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 text-sm font-semibold text-[#14176c] dark:text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#f7a400] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2.5 bg-[#f7a400] hover:bg-[#e19500] text-white font-bold text-xs uppercase tracking-wider px-7 py-4 rounded-md shadow-lg shadow-[#f7a400]/25 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>CONTACT WITH US</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Choose Area Four */}
        <section className="py-20 lg:py-28 bg-[#14176c] text-white relative overflow-hidden">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 relative z-10">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-6">
                <p className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#f7a400] mb-3">
                  WHY WE ARE THE BEST
                </p>
                <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-[1.18] mb-5">
                  Digital Solutions For Your Online Business
                </h2>
                <p className="text-slate-300 leading-relaxed mb-8">
                  We empower executive teams with real-time analytics, market
                  intelligence, and agile operational roadmaps that turn complex
                  challenges into durable competitive advantages.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-5 bg-white/[0.06] border border-white/10 rounded-xl p-5">
                    <div className="w-12 h-12 rounded-lg bg-[#f7a400] text-white flex items-center justify-center shrink-0">
                      <BarChart2 className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-xl text-white mb-1">
                        Market Analysis
                      </h4>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        Deep competitive benchmarking and demand modeling across
                        global regions.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-5 bg-white/[0.06] border border-white/10 rounded-xl p-5">
                    <div className="w-12 h-12 rounded-lg bg-[#191d88] border border-white/20 text-[#f7a400] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-xl text-white mb-1">
                        Business Solutions
                      </h4>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        End-to-end transformation and governance built for
                        long-term enterprise scale.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] border border-white/10">
                  <Image
                    src="/images/hero-consulting.jpg"
                    alt="Digital business consulting solutions"
                    fill
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Counter Bar */}
        <section className="py-16 bg-[#fefbf3] dark:bg-[#0e104b] border-b border-amber-100/70 dark:border-white/10">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {counterStats.map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <h2 className="font-heading text-4xl font-extrabold text-[#14176c] dark:text-white leading-none">
                    {stat.value}
                  </h2>
                  <p className="text-sm text-[#3e4073] dark:text-slate-300 mt-2">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Area Four */}
        <section className="py-20 lg:py-28 bg-white dark:bg-[#0b0c39]">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
              <div className="max-w-lg">
                <p className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#f7a400] mb-3">
                  MEET OUR TEAM
                </p>
                <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#14176c] dark:text-white leading-[1.18]">
                  Business Expertise Is Here For You Can Trust
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#3e4073] dark:text-slate-300 max-w-md">
                Our senior partners bring decades of hands-on leadership in
                corporate finance, digital transformation, and strategic growth.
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
                    <div className="absolute top-3.5 right-3.5 flex flex-col items-center gap-2">
                      <span className="w-10 h-10 rounded-full bg-white text-[#14176c] group-hover:bg-[#f7a400] group-hover:text-white shadow-md flex items-center justify-center transition-colors">
                        <Share2 className="w-4 h-4" />
                      </span>
                      <div className="flex flex-col gap-1.5 opacity-0 -translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300">
                        {[FacebookIcon, TwitterIcon, LinkedinIcon].map(
                          (Icon, idx) => (
                            <Link
                              key={idx}
                              href="/#contact"
                              aria-label="Team social link"
                              className="w-9 h-9 rounded-full bg-white text-[#14176c] hover:bg-[#14176c] hover:text-white shadow-md flex items-center justify-center transition-colors"
                            >
                              <Icon className="w-3.5 h-3.5" />
                            </Link>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="px-3 pt-5">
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

        {/* Request A Call Back Banner */}
        <section className="py-16 lg:py-20 bg-[#14176c] text-white">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-xl">
              <p className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#f7a400] mb-2">
                GET IN TOUCH
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white">
                Request A Call Back
              </h2>
              <p className="text-slate-300 mt-2">
                Ready to transform your business strategy? Schedule a free
                consultation with our senior partners.
              </p>
            </div>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-2.5 bg-[#f7a400] hover:bg-[#e19500] text-white font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-md shadow-lg transition-colors shrink-0"
            >
              <span>REQUEST A FREE CALL</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
