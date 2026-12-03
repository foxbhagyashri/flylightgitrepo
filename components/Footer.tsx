"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import {
  FacebookIcon,
  TwitterIcon,
  InstagramIcon,
  LinkedinIcon,
} from "./SocialIcons";

const instaImages = [
  "/images/hero-consulting.jpg",
  "/images/about-team.jpg",
  "/images/choose-consulting.jpg",
  "/images/team-consulting.jpg",
  "/images/about-team.jpg",
  "/images/choose-consulting.jpg",
];

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="bg-[#0b0c39] text-slate-300 pt-20 pb-8 border-t border-white/10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Column 1: Brand & Info */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="#home" className="flex items-center gap-2.5">
              <svg
                width="34"
                height="28"
                viewBox="0 0 34 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M11.5 2L2 24H7.5L17 2H11.5Z" fill="#ffffff" />
                <path d="M21.5 2L12 24H17.5L27 2H21.5Z" fill="#ffffff" />
                <path d="M26.5 14L22 24H27.5L32 14H26.5Z" fill="#f7a400" />
                <circle cx="19.5" cy="22.5" r="2.5" fill="#f7a400" />
              </svg>
              <span className="font-heading text-2xl font-extrabold text-white">
                APexa
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              Apexa helps organizations convert complex business data into
              strategic assets, actionable insights, and durable growth.
            </p>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#f7a400]" />
                <span>+123 9898 500</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#f7a400]" />
                <span>info@apexa.com</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#f7a400] mt-0.5 shrink-0" />
                <span>256 Avenue, Mark Street, NewYork City</span>
              </div>
            </div>
          </div>

          {/* Column 2: Information */}
          <div className="lg:col-span-2">
            <h4 className="font-heading text-lg font-bold text-white mb-5">
              Information
            </h4>
            <ul className="space-y-3 text-sm">
              {["About Us", "Our Services", "Our Projects", "Meet Team", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#about"
                      className="hover:text-[#f7a400] transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Column 3: Top Links */}
          <div className="lg:col-span-2">
            <h4 className="font-heading text-lg font-bold text-white mb-5">
              Top Links
            </h4>
            <ul className="space-y-3 text-sm">
              {[
                "Strategic Marketing",
                "Investment Planning",
                "Insights & Analytics",
                "Business Consulting",
                "Privacy Policy",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#services"
                    className="hover:text-[#f7a400] transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Instagram & Newsletter */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h4 className="font-heading text-lg font-bold text-white mb-4">
                Instagram Posts
              </h4>
              <div className="grid grid-cols-3 gap-2">
                {instaImages.map((src, idx) => (
                  <div
                    key={idx}
                    className="relative aspect-square rounded-lg overflow-hidden bg-[#14176c]"
                  >
                    <Image
                      src={src}
                      alt={`Apexa gallery ${idx + 1}`}
                      fill
                      className="object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-heading text-base font-bold text-white mb-3">
                Newsletter SignUp!
              </h4>
              {subscribed ? (
                <p className="text-xs text-[#f7a400] font-semibold">
                  Subscribed! Thank you for joining Apexa insights.
                </p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubscribed(true);
                  }}
                  className="flex items-center bg-white/10 rounded-lg p-1 border border-white/10 focus-within:border-[#f7a400]"
                >
                  <input
                    type="email"
                    required
                    placeholder="Enter your email..."
                    className="flex-1 bg-transparent px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="w-9 h-9 rounded-md bg-[#f7a400] hover:bg-[#e19500] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>Copyright &copy; {new Date().getFullYear()} Apexa. All Rights Reserved.</p>
          <div className="flex items-center gap-3">
            {[FacebookIcon, TwitterIcon, InstagramIcon, LinkedinIcon].map((Icon, i) => (
              <a
                key={i}
                href="#home"
                aria-label="Social link"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#f7a400] transition-colors"
              >
                <Icon className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
