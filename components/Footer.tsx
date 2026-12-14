"use client";

import React from "react";
import { HamediaLogo } from "./ui/HamediaLogo";
import { Mail, MapPin, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const companyLinks = [
    { name: "Our company", href: "/company/about" },
    { name: "Leadership", href: "/company/leadership" },
    { name: "Governance & risk", href: "/company/governance" },
    { name: "Development impact", href: "/company/impact" },
    { name: "Careers", href: "/company/careers" },
    { name: "Contact", href: "/company/contact" },
  ];

  const projectLinks = [
    { name: "Business Licensing Software", href: "/projects/licensing" },
    { name: "Arghandab Dairy Farm", href: "/projects/arghandab" },
    { name: "Mazar Dairy Farm", href: "/projects/mazar" },
    { name: "Kabul Dairy Farm", href: "/projects/kabul" },
    { name: "Kabul City Biogas", href: "/projects/biogas" },
    { name: "Development pipeline", href: "/company/pipeline" },
    { name: "Development process", href: "/process" },
  ];

  const sectorLinks = [
    { name: "Why Afghanistan", href: "/afghanistan" },
    { name: "Technology & Systems", href: "/systems" },
    { name: "Hamedia Agency Services", href: "/services" },
    { name: "Partnerships", href: "/company/partners" },
    { name: "Research & insights", href: "/company/research" },
    { name: "News & updates", href: "/company/news" },
  ];

  return (
    <footer className="w-full font-sans">
      {/* Dark Navy Institutional Directory */}
      <div className="bg-[#061e39] text-[#dce5f0] py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Brand, Email & Global Presence Locations */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3">
                <HamediaLogo variant="icon" iconClassName="h-10 w-auto" />
                <div className="flex flex-col leading-none">
                  <span className="text-sm font-black tracking-[0.14em] text-white uppercase">
                    HAMEDIA
                  </span>
                  <span className="text-[10px] font-bold tracking-[0.2em] text-[#ccdae8] uppercase mt-0.5">
                    INVESTMENTS · AFGHANISTAN
                  </span>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-[#ccdae8] max-w-sm">
                Developing and operating real-asset businesses across Afghanistan in technology, agriculture, and clean energy—backed by local execution and international operational support.
              </p>

              {/* Email Only (No Phone Number) */}
              <div className="pt-1">
                <a
                  href="mailto:info@hamediaagency.com"
                  className="inline-flex items-center gap-2.5 text-xs font-semibold text-white hover:text-[#ffbd43] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#ffbd43] flex-shrink-0" />
                  <span>info@hamediaagency.com</span>
                </a>
              </div>

              {/* Global Presence Locations */}
              <div className="pt-3 border-t border-white/10 space-y-2.5">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-[2px] bg-[#ffbd43]" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#ffbd43]">
                    Our Locations
                  </span>
                </div>
                <div className="space-y-2 text-xs text-[#ccdae8]">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-3.5 h-3.5 text-[#ffbd43] mt-0.5 flex-shrink-0" />
                    <span>
                      <strong className="text-white">United States:</strong> 18001 Sky Park Circle #J, Irvine, CA 92614
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-3.5 h-3.5 text-[#ffbd43] mt-0.5 flex-shrink-0" />
                    <span>
                      <strong className="text-white">Philippines:</strong> Zhang Place, Unit ABC, 4th Floor, Brgy. Manggahan, General Trias, Cavite
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-3.5 h-3.5 text-[#ffbd43] mt-0.5 flex-shrink-0" />
                    <span>
                      <strong className="text-white">Afghanistan:</strong> Kabul, Afghanistan
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Directory Column 1: Company */}
            <div className="lg:col-span-2">
              <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#ffbd43] mb-4">
                Company
              </h4>
              <ul className="space-y-2.5 text-xs">
                {companyLinks.map((item) => (
                  <li key={item.name}>
                    <a href={item.href} className="text-[#ccdae8] hover:text-white transition-colors">
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Directory Column 2: Portfolio */}
            <div className="lg:col-span-3">
              <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#ffbd43] mb-4">
                Afghanistan Portfolio
              </h4>
              <ul className="space-y-2.5 text-xs">
                {projectLinks.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="text-[#ccdae8] hover:text-white transition-colors"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Directory Column 3: Sectors */}
            <div className="lg:col-span-2">
              <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#ffbd43] mb-4">
                Sectors
              </h4>
              <ul className="space-y-2.5 text-xs">
                {sectorLinks.map((item) => (
                  <li key={item.name}>
                    <a href={item.href} className="text-[#ccdae8] hover:text-white transition-colors">
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Signature Crisp White Bottom Legal Bar */}
      <div className="bg-white border-t border-[#dde4ed] text-[#4e647b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
            <span className="font-semibold text-[#081e39]">
              © {new Date().getFullYear()} Hamedia Investments
            </span>
            <span className="text-[#c3cfdb]">·</span>
            <span>
              All portfolio stages are shown for informational overview. Project inclusion does not constitute an active offering.
            </span>
          </div>
          <a
            href="#"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 font-bold text-[#081e39] hover:text-[#124dce] transition-colors flex-shrink-0"
          >
            <span>Home</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
