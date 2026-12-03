"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Phone,
  MapPin,
  Mail,
  Clock,
  ChevronDown,
  Search,
  Moon,
  Sun,
  LayoutGrid,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";
import {
  FacebookIcon,
  TwitterIcon,
  InstagramIcon,
  LinkedinIcon,
} from "./SocialIcons";

const navItems = [
  {
    label: "Home",
    href: "/",
    active: true,
  },
  {
    label: "About Us",
    href: "/about",
  },
  {
    label: "Services",
    href: "/services-details",
    children: [
      { label: "Strategic Marketing", href: "/services-details" },
      { label: "Investment Planning", href: "/services-details" },
      { label: "Insights & Analytics", href: "/services-details" },
      { label: "Business Consulting", href: "/services-details" },
    ],
  },
  // {
  //   label: "Pages",
  //   href: "/#projects",
  //   children: [
  //     { label: "Recent Projects", href: "/#projects" },
  //     { label: "Our Team", href: "/#team" },
  //     { label: "Testimonials", href: "/#testimonials" },
  //     { label: "Request A Call Back", href: "/#contact" },
  //   ],
  // },
  {
    label: "Blog",
    href: "/#blog",

  },
  { label: "Contacts", href: "/contact" },
];

export default function Header() {
  const [isDark, setIsDark] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleDarkMode = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  return (
    <>
      {/* Top Info Bar */}
      <div className="bg-[#14176c] text-white text-[13px] py-2.5 hidden lg:block border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <a
              href="tel:+1239898500"
              className="flex items-center gap-2 hover:text-[#f7a400] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-white/80" />
              <span>+123 9898 500</span>
            </a>
            <div className="flex items-center gap-2 text-white/90">
              <MapPin className="w-3.5 h-3.5 text-white/80" />
              <span>256 Avenue, Mark Street, NewYork City</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="mailto:info@apexa.com"
              className="flex items-center gap-2 hover:text-[#f7a400] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-white/80" />
              <span>info@apexa.com</span>
            </a>
            <div className="flex items-center gap-2 text-white/90">
              <Clock className="w-3.5 h-3.5 text-white/80" />
              <span>Mon-Fri: 10:00am - 09:00pm</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled
          ? "bg-white/95 dark:bg-[#0e104b]/95 backdrop-blur-md shadow-md"
          : "bg-white dark:bg-[#0e104b] border-b border-slate-100 dark:border-white/10"
          }`}
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <svg
              width="34"
              height="28"
              viewBox="0 0 34 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M11.5 2L2 24H7.5L17 2H11.5Z"
                fill="currentColor"
                className="text-[#14176c] dark:text-white"
              />
              <path
                d="M21.5 2L12 24H17.5L27 2H21.5Z"
                fill="currentColor"
                className="text-[#14176c] dark:text-white"
              />
              <path
                d="M26.5 14L22 24H27.5L32 14H26.5Z"
                fill="#f7a400"
              />
              <circle cx="19.5" cy="22.5" r="2.5" fill="#f7a400" />
            </svg>
            <span className="font-heading text-2xl font-extrabold tracking-tight text-[#14176c] dark:text-white">
              APexa
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <div key={item.label} className="relative group">
                <a
                  href={item.href}
                  className={`flex items-center gap-1 py-6 text-[15px] font-semibold transition-colors ${item.active
                    ? "text-[#f7a400]"
                    : "text-[#14176c] dark:text-slate-100 hover:text-[#f7a400] dark:hover:text-[#f7a400]"
                    }`}
                >
                  <span>{item.label}</span>
                  {item.children && (
                    <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
                  )}
                </a>

                {item.children && (
                  <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute left-0 top-full w-56 bg-white dark:bg-[#14176c] rounded-lg shadow-xl border border-slate-100 dark:border-white/10 py-2.5 z-50">
                    {item.children.map((sub) => (
                      <a
                        key={sub.label}
                        href={sub.href}
                        className="block px-5 py-2 text-sm font-medium text-[#3e4073] dark:text-slate-200 hover:text-[#f7a400] hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="w-10 h-10 rounded-lg flex items-center justify-center text-[#14176c] dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label="Toggle dark mode"
              className="w-10 h-10 rounded-lg bg-white dark:bg-[#14176c] border border-slate-200 dark:border-white/15 shadow-sm flex items-center justify-center text-[#14176c] dark:text-[#f7a400] hover:border-[#f7a400] transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open company info drawer"
              className="hidden sm:flex w-10 h-10 rounded-lg bg-white dark:bg-[#14176c] border border-slate-200 dark:border-white/15 shadow-sm items-center justify-center text-[#14176c] dark:text-white hover:border-[#f7a400] transition-colors cursor-pointer"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>

            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center justify-center bg-[#f7a400] hover:bg-[#e19500] text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-md shadow-sm transition-all duration-200 hover:shadow-md"
            >
              LET&apos;S TALK
            </Link>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open mobile menu"
              className="lg:hidden w-10 h-10 rounded-lg bg-[#14176c] text-white flex items-center justify-center cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-[100] bg-[#0b0c39]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-2xl bg-white dark:bg-[#14176c] rounded-2xl p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 dark:bg-white/10 flex items-center justify-center text-[#14176c] dark:text-white hover:bg-[#f7a400] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="font-heading text-xl font-bold text-[#14176c] dark:text-white mb-4">
              Search Consulting Services &amp; Insights
            </h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSearchOpen(false);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                placeholder="Search services, projects, articles..."
                autoFocus
                className="flex-1 px-4 py-3 rounded-lg border border-slate-200 dark:border-white/20 bg-slate-50 dark:bg-[#0b0c39] text-[#14176c] dark:text-white focus:outline-none focus:border-[#f7a400]"
              />
              <button
                type="submit"
                className="bg-[#f7a400] hover:bg-[#e19500] text-white font-bold px-6 py-3 rounded-lg transition-colors cursor-pointer"
              >
                Search
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Off-canvas Info Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 w-full max-w-sm bg-white dark:bg-[#0e104b] h-full p-8 overflow-y-auto shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-slate-100 dark:border-white/10">
                <span className="font-heading text-2xl font-extrabold text-[#14176c] dark:text-white">
                  APexa
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close drawer"
                  className="w-9 h-9 rounded-full bg-slate-100 dark:bg-white/10 flex items-center justify-center text-[#14176c] dark:text-white hover:bg-[#f7a400] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-8 space-y-6">
                <div>
                  <h4 className="font-heading text-base font-bold text-[#14176c] dark:text-white mb-1.5">
                    Office Address
                  </h4>
                  <p className="text-sm text-[#3e4073] dark:text-slate-300">
                    256 Avenue, Mark Street, NewYork City, USA
                  </p>
                </div>
                <div>
                  <h4 className="font-heading text-base font-bold text-[#14176c] dark:text-white mb-1.5">
                    Phone Number
                  </h4>
                  <p className="text-sm text-[#3e4073] dark:text-slate-300">
                    +123 9898 500
                  </p>
                  <p className="text-sm text-[#3e4073] dark:text-slate-300">
                    +098 8765 432
                  </p>
                </div>
                <div>
                  <h4 className="font-heading text-base font-bold text-[#14176c] dark:text-white mb-1.5">
                    Email Address
                  </h4>
                  <p className="text-sm text-[#3e4073] dark:text-slate-300">
                    info@apexa.com
                  </p>
                  <p className="text-sm text-[#3e4073] dark:text-slate-300">
                    support@apexa.com
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-slate-100 dark:border-white/10">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#14176c] dark:text-white mb-3">
                Follow Us
              </p>
              <div className="flex items-center gap-3">
                {[FacebookIcon, TwitterIcon, InstagramIcon, LinkedinIcon].map((Icon, i) => (
                  <a
                    key={i}
                    href="#contact"
                    className="w-9 h-9 rounded-full bg-[#ecf6fa] dark:bg-white/10 flex items-center justify-center text-[#14176c] dark:text-white hover:bg-[#f7a400] hover:text-white transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 w-80 max-w-full bg-white dark:bg-[#0e104b] h-full p-6 overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-white/10">
              <span className="font-heading text-xl font-extrabold text-[#14176c] dark:text-white">
                APexa
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/10 flex items-center justify-center text-[#14176c] dark:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <ul className="mt-6 space-y-3">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-2 font-semibold text-[#14176c] dark:text-white hover:text-[#f7a400]"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-4 h-4 opacity-50" />
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-6 w-full inline-flex items-center justify-center bg-[#f7a400] text-white font-bold text-xs uppercase tracking-wider px-5 py-3.5 rounded-md"
            >
              LET&apos;S TALK
            </a>
          </div>
        </div>
      )}
    </>
  );
}
