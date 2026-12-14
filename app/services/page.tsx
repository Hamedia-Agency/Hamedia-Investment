"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ServiceCategory =
  | "All"
  | "Software & support"
  | "Remote operations"
  | "Creative"
  | "Marketing";

interface ServiceItem {
  name: string;
  category: Exclude<ServiceCategory, "All">;
  description: string;
  url: string;
}

const SERVICES: ServiceItem[] = [
  // Software & support
  {
    name: "Custom software development",
    category: "Software & support",
    description: "Applicant portals, internal approval workflows, and operational CRM dashboards.",
    url: "https://www.hamediaagency.com/services/custom-software-development",
  },
  {
    name: "Web design & development",
    category: "Software & support",
    description: "Multilingual websites, institutional landing pages, and clear stakeholder journeys.",
    url: "https://www.hamediaagency.com/services/web-design",
  },
  {
    name: "Technical support",
    category: "Software & support",
    description: "Access troubleshooting, error documentation, and structured issue escalation.",
    url: "https://www.hamediaagency.com/services/technical-support",
  },
  // Remote operations
  {
    name: "Operational support",
    category: "Remote operations",
    description: "Dispatch coordination, supplier follow-ups, task tracking, and daily operational reports.",
    url: "https://www.hamediaagency.com/services/operational-support",
  },
  {
    name: "Virtual assistants",
    category: "Remote operations",
    description: "Meeting coordination, vendor correspondence, and ongoing administrative follow-ups.",
    url: "https://www.hamediaagency.com/services/virtual-assistant",
  },
  {
    name: "Bookkeeping",
    category: "Remote operations",
    description: "Reconciling payments, delivery logs, receipts, and monthly financial review packages.",
    url: "https://www.hamediaagency.com/services/bookkeeping",
  },
  {
    name: "Video monitoring",
    category: "Remote operations",
    description: "Authorized remote site monitoring, shift handoffs, and structured incident logs.",
    url: "https://www.hamediaagency.com/services/video-monitoring",
  },
  {
    name: "Omnichannel support",
    category: "Remote operations",
    description: "Coordinated email, chat, and ticket handling across local and international teams.",
    url: "https://www.hamediaagency.com/services/omnichannel-support",
  },
  {
    name: "Telemarketing & sales",
    category: "Remote operations",
    description: "Prospective buyer interviews, regional outreach, and commercial sales meetings.",
    url: "https://www.hamediaagency.com/services/telemarketing",
  },
  // Creative
  {
    name: "Brand strategy & identity",
    category: "Creative",
    description: "Cohesive brand positioning, visual identity systems, and corporate guidelines.",
    url: "https://www.hamediaagency.com/services/branding",
  },
  {
    name: "Graphic design",
    category: "Creative",
    description: "Product packaging, venture brief sheets, and stakeholder presentation decks.",
    url: "https://www.hamediaagency.com/services/graphic-design",
  },
  {
    name: "Photography",
    category: "Creative",
    description: "Permissioned original site photography and operational documentation.",
    url: "https://www.hamediaagency.com/services/photography",
  },
  {
    name: "Video production",
    category: "Creative",
    description: "Field progress updates, facility walkthroughs, and staff training films.",
    url: "https://www.hamediaagency.com/services/video-production",
  },
  {
    name: "Copywriting",
    category: "Creative",
    description: "Project proposals, institutional web pages, and clear operational documentation.",
    url: "https://www.hamediaagency.com/services/copywriting",
  },
  {
    name: "Content creation",
    category: "Creative",
    description: "Articles, short updates, and launch materials for regional audiences.",
    url: "https://www.hamediaagency.com/services/content-creation",
  },
  // Marketing
  {
    name: "Marketing strategy",
    category: "Marketing",
    description: "Go-to-market planning and regional positioning for operating ventures.",
    url: "https://www.hamediaagency.com/services/marketing-strategy",
  },
  {
    name: "Search engine optimization",
    category: "Marketing",
    description: "Technical and content optimization so stakeholders find official project updates.",
    url: "https://www.hamediaagency.com/services/seo",
  },
  {
    name: "Paid search & PPC",
    category: "Marketing",
    description: "Targeted digital campaigns supporting commercial product launches.",
    url: "https://www.hamediaagency.com/services/ppc-advertising",
  },
  {
    name: "Social media management",
    category: "Marketing",
    description: "Consistent institutional and community updates across regional channels.",
    url: "https://www.hamediaagency.com/services/social-media-management",
  },
  {
    name: "Email marketing",
    category: "Marketing",
    description: "Structured partner briefings, milestone updates, and customer communications.",
    url: "https://www.hamediaagency.com/services/digital/email-marketing",
  },
];

const CATEGORIES: ServiceCategory[] = [
  "All",
  "Software & support",
  "Remote operations",
  "Creative",
  "Marketing",
];

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("All");

  const filtered =
    activeCategory === "All"
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <div className="w-full bg-white text-[#081e39] font-sans">
      {/* Hero */}
      <section className="bg-[#061e39] text-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#ccdae8] hover:text-[#ffbd43] transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to home</span>
          </Link>

          <div className="max-w-3xl">
            <div className="w-[29px] h-[3px] bg-[#ffbd43] mb-3" />
            <span className="block text-[12px] font-bold uppercase tracking-[1.6px] text-[#ccdae8] mb-4">
              Business Services
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-[-0.035em] text-white mb-6">
              Hamedia Agency services
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#dce5f0]">
              Explore services offered by Hamedia Agency. The examples below show how these capabilities support a venture from its first business plan to daily operations.
            </p>
          </div>
        </div>
      </section>

      {/* Filterable Service Directory */}
      <section className="py-20 bg-white border-b border-[#dde4ed]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <div className="w-[29px] h-[3px] bg-[#ffbd43] mb-3" />
            <span className="block text-[12px] font-bold uppercase tracking-[1.6px] text-[#124dce] mb-2">
              Service Directory
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#081e39] mb-3">
              What does your team need?
            </h2>
            <p className="text-sm text-[#465c72] max-w-2xl">
              Choose a service to open its page on Hamedia Agency. Scope, availability, and operational support are agreed directly with the Agency or via{" "}
              <a href="mailto:info@hamediaagency.com" className="font-semibold text-[#124dce] hover:underline">
                info@hamediaagency.com
              </a>
              .
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-6 border-b border-[#dde4ed] mb-10">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "pb-3 text-xs sm:text-sm font-bold transition-colors border-b-2 -mb-[1px]",
                    active
                      ? "border-[#124dce] text-[#124dce]"
                      : "border-transparent text-[#4e647b] hover:text-[#081e39]"
                  )}
                >
                  {cat === "All" ? "All services" : cat}
                </button>
              );
            })}
          </div>

          {/* Service Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((svc) => (
              <a
                key={svc.name}
                href={svc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-[#dde4ed] hover:border-[#124dce] p-6 bg-white flex flex-col justify-between transition-colors"
              >
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#124dce] mb-2">
                    {svc.category}
                  </span>
                  <h3 className="text-lg font-bold text-[#081e39] group-hover:text-[#124dce] transition-colors mb-2 flex items-center justify-between gap-2">
                    <span>{svc.name}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#65798e] group-hover:text-[#124dce] flex-shrink-0" />
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#465c72]">
                    {svc.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Two ways to get started */}
      <section className="py-20 bg-[#eff4f8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <div className="w-[29px] h-[3px] bg-[#ffbd43] mb-3" />
            <span className="block text-[12px] font-bold uppercase tracking-[1.6px] text-[#124dce] mb-2">
              Working Together
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#081e39]">
              Two ways to get started
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white border border-[#dde4ed] p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-[#081e39] mb-3">
                  Request a service
                </h3>
                <p className="text-sm leading-relaxed text-[#465c72] mb-6">
                  Share your workflow, timeline, and expected workload with Hamedia Agency to align on dedicated engineering or remote operations support.
                </p>
              </div>
              <a
                href="https://www.hamediaagency.com/contact"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-sm font-bold text-[#124dce] hover:text-[#00379a]"
              >
                Contact Hamedia Agency
                <ArrowUpRight className="ml-1.5 w-4 h-4" />
              </a>
            </div>

            <div className="bg-white border border-[#dde4ed] p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-[#081e39] mb-3">
                  Propose a venture
                </h3>
                <p className="text-sm leading-relaxed text-[#465c72] mb-6">
                  Outline the site, business case, and work already completed for an Afghanistan project needing an operating development partner.
                </p>
              </div>
              <Link
                href="/company/partners"
                className="inline-flex items-center text-sm font-bold text-[#124dce] hover:text-[#00379a]"
              >
                Partnerships
                <ArrowRight className="ml-1.5 w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
