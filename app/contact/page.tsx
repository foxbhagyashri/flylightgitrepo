"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  MapPin,
  PhoneCall,
  Mail,
  Send,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb Area */}
        <section className="relative py-20 lg:py-24 bg-[#ecf6fa] dark:bg-[#0e104b] overflow-hidden border-b border-slate-200/70 dark:border-white/10">
          <Image
            src="/images/team-consulting.jpg"
            alt="Contact Apexa Consulting"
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
              Contact With Us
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
              <span className="text-[#f7a400]">Contact With Us</span>
            </nav>
          </div>
        </section>

        {/* Contact Area (Map + Info + Message Form) */}
        <section className="py-20 lg:py-28 bg-white dark:bg-[#0b0c39]">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
            {/* Embedded Map */}
            <div className="rounded-2xl overflow-hidden shadow-md border border-slate-200 dark:border-white/10 mb-16 lg:mb-20 h-[340px] sm:h-[420px] bg-slate-100">
              <iframe
                title="Apexa Office Location"
                src="https://www.google.com/maps?q=New+York,+NY&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
              {/* Left Column: How can we help you? */}
              <div className="lg:col-span-5">
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#14176c] dark:text-white mb-4">
                  How can we help you?
                </h2>
                <p className="text-[#3e4073] dark:text-slate-300 leading-relaxed mb-9">
                  Have a question about our consulting services, financial
                  planning, or enterprise analytics? Reach out to our New York
                  advisory team directly.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-[#ecf6fa] dark:bg-white/10 flex items-center justify-center text-[#14176c] dark:text-[#f7a400] shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-heading text-lg font-bold text-[#14176c] dark:text-white mb-1">
                        Address
                      </h4>
                      <p className="text-sm text-[#3e4073] dark:text-slate-300">
                        256 Avenue, Mark Street, NewYork City, USA
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-[#fef6e6] dark:bg-white/10 flex items-center justify-center text-[#f7a400] shrink-0">
                      <PhoneCall className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-heading text-lg font-bold text-[#14176c] dark:text-white mb-1">
                        Phone
                      </h4>
                      <a
                        href="tel:+1239898500"
                        className="block text-sm text-[#3e4073] dark:text-slate-300 hover:text-[#f7a400] transition-colors"
                      >
                        +123 9898 500
                      </a>
                      <a
                        href="tel:+0988765432"
                        className="block text-sm text-[#3e4073] dark:text-slate-300 hover:text-[#f7a400] transition-colors"
                      >
                        +098 8765 432
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-[#ecf6fa] dark:bg-white/10 flex items-center justify-center text-[#14176c] dark:text-[#f7a400] shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-heading text-lg font-bold text-[#14176c] dark:text-white mb-1">
                        E-mail
                      </h4>
                      <a
                        href="mailto:info@apexa.com"
                        className="block text-sm text-[#3e4073] dark:text-slate-300 hover:text-[#f7a400] transition-colors"
                      >
                        info@apexa.com
                      </a>
                      <a
                        href="mailto:support@apexa.com"
                        className="block text-sm text-[#3e4073] dark:text-slate-300 hover:text-[#f7a400] transition-colors"
                      >
                        support@apexa.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Give Us a Message Form */}
              <div className="lg:col-span-7">
                <div className="bg-[#f8fafc] dark:bg-[#14176c] rounded-2xl p-8 sm:p-10 border border-slate-100 dark:border-white/10 shadow-sm">
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#14176c] dark:text-white mb-2">
                    Give Us a Message
                  </h2>
                  <p className="text-sm text-[#3e4073] dark:text-slate-300 mb-7">
                    Your email address will not be published. Required fields
                    are marked *
                  </p>

                  {submitted ? (
                    <div className="bg-white dark:bg-[#0b0c39] border border-[#f7a400] rounded-xl p-6 flex items-center gap-4">
                      <CheckCircle2 className="w-8 h-8 text-[#f7a400] shrink-0" />
                      <div>
                        <h4 className="font-heading font-bold text-lg text-[#14176c] dark:text-white">
                          Message Sent Successfully!
                        </h4>
                        <p className="text-sm text-[#3e4073] dark:text-slate-300">
                          Thank you for reaching out. Our consulting team will
                          reply shortly.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                        <textarea
                          rows={5}
                          required
                          placeholder="Message *"
                          className="w-full px-4 py-3.5 rounded-lg bg-white dark:bg-[#0b0c39] border border-slate-200 dark:border-white/15 text-[#14176c] dark:text-white placeholder:text-slate-400 text-sm focus:outline-none focus:border-[#f7a400]"
                        />
                      </div>

                      <div className="grid sm:grid-cols-3 gap-4">
                        <input
                          type="text"
                          required
                          placeholder="Name *"
                          className="w-full px-4 py-3.5 rounded-lg bg-white dark:bg-[#0b0c39] border border-slate-200 dark:border-white/15 text-[#14176c] dark:text-white placeholder:text-slate-400 text-sm focus:outline-none focus:border-[#f7a400]"
                        />
                        <input
                          type="email"
                          required
                          placeholder="Email *"
                          className="w-full px-4 py-3.5 rounded-lg bg-white dark:bg-[#0b0c39] border border-slate-200 dark:border-white/15 text-[#14176c] dark:text-white placeholder:text-slate-400 text-sm focus:outline-none focus:border-[#f7a400]"
                        />
                        <input
                          type="tel"
                          placeholder="Phone"
                          className="w-full px-4 py-3.5 rounded-lg bg-white dark:bg-[#0b0c39] border border-slate-200 dark:border-white/15 text-[#14176c] dark:text-white placeholder:text-slate-400 text-sm focus:outline-none focus:border-[#f7a400]"
                        />
                      </div>

                      <label className="flex items-center gap-2.5 text-xs sm:text-sm text-[#3e4073] dark:text-slate-300 cursor-pointer">
                        <input
                          type="checkbox"
                          className="rounded border-slate-300 text-[#f7a400] focus:ring-[#f7a400]"
                        />
                        <span>
                          Save my name, email, and website in this browser for
                          the next time I comment.
                        </span>
                      </label>

                      <button
                        type="submit"
                        className="inline-flex items-center gap-2.5 bg-[#f7a400] hover:bg-[#e19500] text-white font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-md shadow-lg shadow-[#f7a400]/25 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                      >
                        <span>SUBMIT POST</span>
                        <Send className="w-4 h-4" />
                      </button>
                    </form>
                  )}
                </div>
              </div>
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
                Ever find yourself staring at your computer screen with a good
                consulting slogan to come to mind? Let&apos;s talk.
              </p>
            </div>

            <a
              href="tel:+1239898500"
              className="inline-flex items-center gap-2.5 bg-[#f7a400] hover:bg-[#e19500] text-white font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-md shadow-lg transition-colors shrink-0"
            >
              <span>CALL +123 9898 500</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
