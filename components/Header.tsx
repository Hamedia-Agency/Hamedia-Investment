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
    id: "investments",
    label: "Investments",
    items: [
      { label: "Investment sectors", href: "/#sectors", description: "Technology, agriculture & clean energy" },
      { label: "Technology & systems", href: "/sectors/technology", description: "National digital licensing & systems" },
      { label: "Agriculture & dairy", href: "/sectors/agriculture", description: "Arghandab, Mazar & Kabul dairy hubs" },
      { label: "Energy & infrastructure", href: "/sectors/energy", description: "Farm solar & Kabul City Biogas" },
      { label: "Project portfolio", href: "/#portfolio", description: "All five projects across Afghanistan" },
      { label: "Development pipeline", href: "/company/pipeline", description: "Stages from feasibility to expansion" },
      { label: "Investment process", href: "/process", description: "Four-stage operational framework" },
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
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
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
      {/* Sticky Institutional White Header */}
      <header className="sticky top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#dde4ed] w-full">
        <div
          ref={navRef}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[76px] flex items-center justify-between gap-6"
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
            <HamediaLogo variant="icon" iconClassName="h-10 w-auto" />
            <div className="flex flex-col leading-none">
              <span className="font-sans text-[13px] font-black tracking-[0.14em] text-[#061e39] uppercase">
                HAMEDIA
              </span>
              <span className="font-sans text-[9px] font-bold tracking-[0.2em] text-[#4e647b] uppercase mt-0.5">
                INVESTMENTS
              </span>
            </div>
          </Link>

          {/* Desktop Navigation with Dropdowns (Concept Site Pattern, using "Ventures") */}
          <nav className="hidden lg:flex items-center gap-7">
            <Link
              href="/afghanistan"
              className="text-[13px] font-semibold text-[#081e39] hover:text-[#124dce] transition-colors tracking-tight"
            >
              Why Afghanistan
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
                      "inline-flex items-center gap-1 text-[13px] font-semibold transition-colors tracking-tight py-2",
                      isOpen ? "text-[#124dce]" : "text-[#081e39] hover:text-[#124dce]"
                    )}
                  >
                    <span>{dd.label}</span>
                    <ChevronDown
                      className={cn(
                        "w-3.5 h-3.5 transition-transform duration-200",
                        isOpen && "rotate-180 text-[#124dce]"
                      )}
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full mt-2 w-72 bg-white border border-[#dde4ed] shadow-xl py-2 z-50">
                      {dd.items.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noopener noreferrer" : undefined}
                          onClick={(e) => handleLinkClick(e, item.href, item.external)}
                          className="block px-4 py-2.5 hover:bg-[#eff4f8] transition-colors group/item"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[13px] font-bold text-[#081e39] group-hover/item:text-[#124dce]">
                              {item.label}
                            </span>
                            {item.external && (
                              <ExternalLink className="w-3 h-3 text-[#65798e] group-hover/item:text-[#124dce]" />
                            )}
                          </div>
                          {item.description && (
                            <span className="block text-[11px] text-[#4e647b] mt-0.5 leading-snug">
                              {item.description}
                            </span>
                          )}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <a
              href="#portfolio"
              onClick={(e) => handleLinkClick(e, "#portfolio")}
              className="text-[13px] font-semibold text-[#081e39] hover:text-[#124dce] transition-colors tracking-tight"
            >
              Portfolio
            </a>
          </nav>

          {/* Right CTA */}
          <div className="hidden lg:flex items-center flex-shrink-0">
            <Link
              href="/company/contact"
              className="inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-bold bg-[#061e39] hover:bg-[#124dce] text-white transition-colors duration-200 group"
            >
              Investor Relations
              <ArrowRight className="ml-2 w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden inline-flex items-center gap-2 px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#061e39] border border-[#dde4ed] hover:border-[#061e39] transition-colors"
            aria-label="Toggle menu"
          >
            <span>Menu</span>
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-x-0 top-[76px] bottom-0 z-40 lg:hidden bg-white border-t border-[#dde4ed] p-6 flex flex-col justify-between overflow-y-auto"
          >
            <div className="space-y-6">
              <div>
                <a
                  href="#about"
                  onClick={(e) => handleLinkClick(e, "#about")}
                  className="py-3 border-b border-[#dde4ed] text-sm font-bold text-[#081e39] flex items-center justify-between"
                >
                  <span>Why Afghanistan</span>
                  <ChevronRight className="w-4 h-4 text-[#65798e]" />
                </a>
              </div>

              {DROPDOWNS.map((dd) => (
                <div key={dd.id}>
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
                        className="py-3 text-sm font-semibold text-[#081e39] hover:text-[#124dce] flex items-center justify-between"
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
                </div>
              ))}
            </div>

            <div className="pt-6">
              <Link
                href="/company/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center w-full py-3.5 text-sm font-bold bg-[#061e39] hover:bg-[#124dce] text-white transition-colors"
              >
                Investor Relations
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
