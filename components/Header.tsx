"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { HamediaLogo } from "./ui/HamediaLogo";
import { Menu, X, ArrowRight, ChevronDown, ChevronRight, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface DropdownItem {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
}

interface NavDropdown {
  id: string;
  label: string;
  items: DropdownItem[];
}

const DROPDOWNS: NavDropdown[] = [
  {
    id: "company",
    label: "Company",
    items: [
      { label: "Our company", href: "/company/about", description: "Registered Afghan company with a hands-on role" },
      { label: "Leadership", href: "/company/leadership", description: "Field operations & international oversight" },
      { label: "Governance & risk", href: "/company/governance", description: "Staged discipline & asset separation" },
      { label: "Development impact", href: "/company/impact", description: "Jobs, domestic dairy & public efficiency" },
      { label: "Careers", href: "/company/careers", description: "Opportunities across Afghanistan, PH & US" },
      { label: "Contact", href: "/company/contact", description: "US, Philippines & Kabul locations" },
    ],
  },
  {
    id: "ventures",
    label: "Ventures",
    items: [
      { label: "Focus sectors", href: "/#sectors", description: "Technology, agriculture & clean energy" },
      { label: "Technology & systems", href: "/sectors/technology", description: "National digital licensing & systems" },
      { label: "Agriculture & dairy", href: "/sectors/agriculture", description: "Arghandab, Mazar & Kabul dairy hubs" },
      { label: "Energy & infrastructure", href: "/sectors/energy", description: "Farm solar & Kabul City Biogas" },
      { label: "Project portfolio", href: "/#portfolio", description: "All five projects across Afghanistan" },
      { label: "Development pipeline", href: "/company/pipeline", description: "Stages from feasibility to expansion" },
      { label: "Development process", href: "/process", description: "Four-stage operational framework" },
    ],
  },
  {
    id: "capabilities",
    label: "Capabilities",
    items: [
      { label: "Technology & systems", href: "/systems", description: "Software workspaces & operational workflows" },
      { label: "Hamedia Agency services", href: "/services", description: "20 software, operations, creative & marketing services" },
      { label: "Partnerships", href: "/company/partners", description: "Discuss a venture or propose a project" },
    ],
  },
  {
    id: "insights",
    label: "Insights",
    items: [
      { label: "Why Afghanistan", href: "/afghanistan", description: "Practical local needs & regional context" },
      { label: "Research & insights", href: "/company/research", description: "World Bank, FAO & pilot field lessons" },
      { label: "News & updates", href: "/company/news", description: "Latest milestones across all 5 ventures" },
    ],
  },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, external?: boolean) => {
    setOpenDropdown(null);
    setIsMobileMenuOpen(false);
    if (external || href.startsWith("http") || href.startsWith("/")) {
      return;
    }
    e.preventDefault();
    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const headerOffset = 76;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Sticky Institutional White Header with Scroll Elevation */}
      <motion.header
        initial={{ y: -12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "sticky top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b w-full transition-all duration-300",
          isScrolled
            ? "border-[#c3cfdb] shadow-[0_6px_24px_rgba(6,30,57,0.08)]"
            : "border-[#dde4ed] shadow-none"
        )}
      >
        <div
          ref={navRef}
          className={cn(
            "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6 transition-all duration-300",
            isScrolled ? "h-[68px]" : "h-[76px]"
          )}
        >
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={() => {
              setOpenDropdown(null);
              setIsMobileMenuOpen(false);
            }}
            className="flex items-center gap-3 focus:outline-none group flex-shrink-0"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
            >
              <HamediaLogo variant="icon" iconClassName="h-10 w-auto" />
            </motion.div>
            <div className="flex flex-col leading-none">
              <span className="font-sans text-[13px] font-black tracking-[0.14em] text-[#061e39] group-hover:text-[#124dce] transition-colors uppercase">
                HAMEDIA
              </span>
              <span className="font-sans text-[9px] font-bold tracking-[0.2em] text-[#4e647b] uppercase mt-0.5">
                INVESTMENTS
              </span>
            </div>
          </Link>

          {/* Desktop Navigation with Animated Underlines & Smooth Dropdowns */}
          <nav className="hidden lg:flex items-center gap-7">
            <Link
              href="/afghanistan"
              onClick={() => setOpenDropdown(null)}
              className="group/nav relative py-2 text-[13px] font-semibold text-[#081e39] hover:text-[#124dce] transition-colors tracking-tight"
            >
              <span>Why Afghanistan</span>
              <span className="absolute left-0 bottom-0 h-[2px] w-full bg-[#124dce] origin-left scale-x-0 group-hover/nav:scale-x-100 transition-transform duration-200 ease-out" />
            </Link>

            {DROPDOWNS.map((dd) => {
              const isOpen = openDropdown === dd.id;
              return (
                <div key={dd.id} className="relative">
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isOpen ? null : dd.id)}
                    aria-expanded={isOpen}
                    className={cn(
                      "group/nav relative inline-flex items-center gap-1 text-[13px] font-semibold transition-colors tracking-tight py-2",
                      isOpen ? "text-[#124dce]" : "text-[#081e39] hover:text-[#124dce]"
                    )}
                  >
                    <span>{dd.label}</span>
                    <ChevronDown
                      className={cn(
                        "w-3.5 h-3.5 transition-transform duration-200 ease-out",
                        isOpen && "rotate-180 text-[#124dce]"
                      )}
                    />
                    <span
                      className={cn(
                        "absolute left-0 bottom-0 h-[2px] w-full bg-[#124dce] origin-left transition-transform duration-200 ease-out",
                        isOpen ? "scale-x-100" : "scale-x-0 group-hover/nav:scale-x-100"
                      )}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-0 top-full mt-2 w-72 bg-white border border-[#dde4ed] border-t-2 border-t-[#124dce] shadow-[0_16px_40px_rgba(6,30,57,0.14)] py-2 z-50 origin-top-left"
                      >
                        {dd.items.map((item, idx) => (
                          <motion.div
                            key={item.label}
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.16, delay: idx * 0.025 }}
                          >
                            <a
                              href={item.href}
                              target={item.external ? "_blank" : undefined}
                              rel={item.external ? "noopener noreferrer" : undefined}
                              onClick={(e) => handleLinkClick(e, item.href, item.external)}
                              className="block px-4 py-2.5 hover:bg-[#eff4f8] transition-colors group/item"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-[13px] font-bold text-[#081e39] group-hover/item:text-[#124dce] group-hover/item:translate-x-0.5 transition-all duration-150">
                                  {item.label}
                                </span>
                                {item.external ? (
                                  <ExternalLink className="w-3 h-3 text-[#65798e] group-hover/item:text-[#124dce] transition-colors" />
                                ) : (
                                  <ChevronRight className="w-3.5 h-3.5 text-[#124dce] opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all duration-150" />
                                )}
                              </div>
                              {item.description && (
                                <span className="block text-[11px] text-[#4e647b] mt-0.5 leading-snug">
                                  {item.description}
                                </span>
                              )}
                            </a>
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            <Link
              href="/#portfolio"
              onClick={() => setOpenDropdown(null)}
              className="group/nav relative py-2 text-[13px] font-semibold text-[#081e39] hover:text-[#124dce] transition-colors tracking-tight"
            >
              <span>Portfolio</span>
              <span className="absolute left-0 bottom-0 h-[2px] w-full bg-[#124dce] origin-left scale-x-0 group-hover/nav:scale-x-100 transition-transform duration-200 ease-out" />
            </Link>
          </nav>

          {/* Right CTA */}
          <div className="hidden lg:flex items-center flex-shrink-0">
            <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/company/contact"
                onClick={() => setOpenDropdown(null)}
                className="inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-bold bg-[#061e39] hover:bg-[#124dce] text-white transition-colors duration-200 group shadow-sm hover:shadow-md"
              >
                Contact Us
                <ArrowRight className="ml-2 w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </motion.div>
          </div>

          {/* Mobile Menu Toggle */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden inline-flex items-center gap-2 px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#061e39] border border-[#dde4ed] hover:border-[#061e39] transition-colors"
            aria-label="Toggle menu"
          >
            <span>Menu</span>
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </motion.button>
        </div>
      </motion.header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[68px] bottom-0 z-40 lg:hidden bg-white border-t border-[#dde4ed] p-6 flex flex-col justify-between overflow-y-auto"
          >
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Link
                  href="/afghanistan"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-3 border-b border-[#dde4ed] text-sm font-bold text-[#081e39] hover:text-[#124dce] flex items-center justify-between transition-colors"
                >
                  <span>Why Afghanistan</span>
                  <ChevronRight className="w-4 h-4 text-[#65798e]" />
                </Link>
              </motion.div>

              {DROPDOWNS.map((dd, groupIdx) => (
                <motion.div
                  key={dd.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, delay: 0.04 * (groupIdx + 1) }}
                >
                  <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#124dce] mb-2">
                    {dd.label}
                  </span>
                  <div className="divide-y divide-[#dde4ed] border-t border-b border-[#dde4ed]">
                    {dd.items.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        onClick={(e) => handleLinkClick(e, item.href, item.external)}
                        className="py-3 text-sm font-semibold text-[#081e39] hover:text-[#124dce] flex items-center justify-between transition-colors"
                      >
                        <span>{item.label}</span>
                        {item.external ? (
                          <ExternalLink className="w-3.5 h-3.5 text-[#65798e]" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-[#65798e]" />
                        )}
                      </a>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, delay: 0.18 }}
              className="pt-6"
            >
              <Link
                href="/company/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center w-full py-3.5 text-sm font-bold bg-[#061e39] hover:bg-[#124dce] text-white transition-colors"
              >
                Contact Us
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
