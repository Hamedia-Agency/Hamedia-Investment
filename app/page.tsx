"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  X,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { PROJECTS, SectorFilter } from "@/lib/projects";

const APPROACH_STEPS = [
  {
    num: "01",
    title: "Assess local needs",
    body: "We start with the people who will use the service. For business licensing, that means understanding what applicants submit and how staff review each case.",
  },
  {
    num: "02",
    title: "Plan the venture",
    body: "We separate current assets from proposed spending. At Arghandab, this means distinguishing the operating farm from planned livestock, processing and power investments.",
  },
  {
    num: "03",
    title: "Build with local teams",
    body: "We work with the people responsible for daily operations to define responsibilities, document procedures and identify where software can reduce manual work.",
  },
  {
    num: "04",
    title: "Review progress",
    body: "We compare the work completed with the next milestone. For projects under study, the decision may be to revise the plan or wait for stronger evidence.",
  },
];

const SECTORS = [
  {
    title: "Technology & Systems",
    slug: "technology",
    filter: "Technology" as SectorFilter,
    summary:
      "Digital platforms and government-facing software simplifying public licensing, record-keeping, and everyday operational workflows.",
    image: "/images/sector-tech.jpg",
  },
  {
    title: "Agriculture & Dairy",
    slug: "agriculture",
    filter: "Agriculture" as SectorFilter,
    summary:
      "Operating Arghandab Dairy Farm in Kandahar and developing two additional regional dairy projects in Mazar and Kabul.",
    image: "/images/sector-agriculture.jpg",
  },
  {
    title: "Energy & Infrastructure",
    slug: "energy",
    filter: "Energy" as SectorFilter,
    summary:
      "Dependable local energy systems—from on-site farm power to municipal biogas—strengthening essential operations across Afghanistan.",
    image: "/images/sector-energy.jpg",
  },
];

function SectionTag({ label, dark = false }: { label: string; dark?: boolean }) {
  return (
    <div className="mb-4">
      <div className="w-[29px] h-[3px] bg-[#ffbd43] mb-3" />
      <span
        className={cn(
          "block font-sans text-[12px] font-bold uppercase tracking-[1.6px]",
          dark ? "text-[#ccdae8]" : "text-[#124dce]"
        )}
      >
        {label}
      </span>
    </div>
  );
}

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<SectorFilter>("All");
  const [openSteps, setOpenSteps] = useState<number[]>([0]);
  const [modalMode, setModalMode] = useState<"inquiry" | "proposal" | null>(null);

  const toggleStep = (idx: number) => {
    setOpenSteps((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    project: "Arghandab Dairy Farm",
    proposalTitle: "",
    message: "",
  });

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.sector === activeFilter);

  const openModal = (mode: "inquiry" | "proposal") => {
    setSubmitted(false);
    setModalMode(mode);
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Message received. Our team will respond via info@hamediaagency.com.");
  };

  return (
    <div className="w-full bg-white text-[#081e39] font-sans">
      {/* 1. HERO SECTION (Deep Navy #061e39 + Left-Blended Afghanistan Landscape) */}
      <section className="relative bg-[#061e39] text-white overflow-hidden">
        {/* Right-side Kabul hillside & Hindu Kush photo blended seamlessly into #061e39 on the left */}
        <div
          className="absolute inset-y-0 right-0 w-full lg:w-[58%] bg-cover bg-center opacity-40 lg:opacity-90 pointer-events-none"
          style={{
            backgroundImage: "url('/images/hero-afghanistan.jpg')",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, #061e39 0%, #061e39 46%, rgba(6,30,57,0.72) 66%, rgba(6,30,57,0.28) 100%)",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-36">
          <div className="max-w-2xl">
            <SectionTag label="AFGHAN INVESTMENT COMPANY" dark />

            <h1 className="text-[44px] sm:text-[62px] lg:text-[74px] font-bold leading-[1.04] tracking-[-0.04em] text-white mb-6">
              Building
              <br />
              Afghanistan&apos;s
              <br />
              future.
            </h1>

            <p className="text-base sm:text-lg leading-[1.6] text-[#dce5f0] mb-10 max-w-xl">
              Hamedia Investments brings operating expertise, technology, and local teams together to build real businesses across Afghanistan&apos;s technology, agriculture, and energy sectors.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-bold bg-[#124dce] hover:bg-[#2665e8] text-white transition-colors duration-200 group"
              >
                Explore our portfolio
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <Link
                href="/afghanistan"
                className="inline-flex items-center text-sm font-bold text-white hover:text-[#ffbd43] transition-colors group"
              >
                Why Afghanistan
                <ArrowRight className="ml-1.5 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SECTORS SECTION (Crisp White #ffffff) */}
      <section id="sectors" className="py-20 sm:py-28 bg-white border-b border-[#dde4ed]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <SectionTag label="FOCUS SECTORS" />
            <h2 className="text-3xl sm:text-5xl font-bold leading-[1.06] tracking-[-0.035em] text-[#081e39]">
              Where we build
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SECTORS.map((sec) => (
              <Link
                key={sec.title}
                href={`/sectors/${sec.slug}`}
                className="group flex flex-col border border-[#dde4ed] bg-white hover:border-[#124dce] transition-colors duration-200"
              >
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#061e39]">
                  <img
                    src={sec.image}
                    alt={sec.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-[#061e39]/15 group-hover:bg-transparent transition-colors" />
                </div>
                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <h3 className="text-xl font-bold tracking-[-0.02em] text-[#081e39] group-hover:text-[#124dce] transition-colors mb-2.5">
                      {sec.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#465c72] mb-5">
                      {sec.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center text-xs font-bold uppercase tracking-[0.08em] text-[#124dce]">
                    Explore sector
                    <ArrowRight className="ml-1.5 w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OUR APPROACH (Dark Navy Gradient + Interactive 4-Step Accordion) */}
      <section
        id="approach"
        className="py-20 sm:py-28 text-white"
        style={{ background: "linear-gradient(115deg, #06284b, #05182d)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <SectionTag label="OUR APPROACH" dark />
              <h2 className="text-3xl sm:text-5xl font-bold leading-[1.06] tracking-[-0.035em] text-white mb-6">
                How we develop a venture
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#ccdae8] mb-8">
                Every project follows a disciplined, staged process—starting with on-the-ground feasibility and local pilot operations before scaling across provinces.
              </p>
              <Link
                href="/process"
                className="inline-flex items-center text-sm font-bold text-[#ffbd43] hover:text-white transition-colors group"
              >
                View the full process
                <ArrowRight className="ml-1.5 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            <div className="lg:col-span-7 divide-y divide-white/15 border-t border-b border-white/15">
              {APPROACH_STEPS.map((step, idx) => {
                const isOpen = openSteps.includes(idx);
                return (
                  <div key={step.num} className="py-6">
                    <button
                      type="button"
                      onClick={() => toggleStep(idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left group"
                    >
                      <div className="flex items-baseline gap-5">
                        <span className="font-mono text-[13px] font-bold text-[#ffcb66]">
                          {step.num}
                        </span>
                        <span className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-white group-hover:text-[#ffbd43] transition-colors">
                          {step.title}
                        </span>
                      </div>
                      <span className="text-2xl font-light leading-none text-white/90 group-hover:text-[#ffbd43] transition-colors select-none flex-shrink-0 w-6 text-center">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="mt-3.5 pl-10 pr-8 text-sm sm:text-[15px] leading-[1.6] text-[#ccdae8]">
                        {step.body}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. PROJECT PORTFOLIO (Filterable 5-Project List + Arghandab Hover Website Preview) */}
      <section id="portfolio" className="py-20 sm:py-28 bg-white border-b border-[#dde4ed]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <SectionTag label="FIVE PROJECTS ACROSS AFGHANISTAN" />
              <h2 className="text-3xl sm:text-5xl font-bold leading-[1.06] tracking-[-0.035em] text-[#081e39]">
                Our project portfolio
              </h2>
            </div>

            {/* Interactive Sector Filter Tabs */}
            <div className="flex flex-wrap items-center gap-6 border-b border-[#dde4ed]">
              {(["All", "Technology", "Agriculture", "Energy"] as SectorFilter[]).map(
                (tab) => {
                  const active = activeFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveFilter(tab)}
                      className={cn(
                        "pb-3 text-xs sm:text-sm font-bold transition-colors border-b-2 -mb-[1px]",
                        active
                          ? "border-[#124dce] text-[#124dce]"
                          : "border-transparent text-[#4e647b] hover:text-[#081e39]"
                      )}
                    >
                      {tab === "All" ? "All projects" : tab}
                    </button>
                  );
                }
              )}
            </div>
          </div>

          {/* Portfolio Rows */}
          <div className="divide-y divide-[#dde4ed] border-t border-b border-[#dde4ed]">
            {filteredProjects.map((project) => (
              <div
                key={project.index}
                className="relative py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center hover:bg-[#eff4f8]/60 px-2 sm:px-4 transition-colors"
              >
                {/* Index & Clickable Title */}
                <div className="md:col-span-5 flex items-start gap-4">
                  <span className="font-mono text-[13px] font-bold text-[#65798e] pt-1">
                    {project.index}
                  </span>
                  <div>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group/title inline-flex items-center gap-1.5 text-lg sm:text-xl font-bold tracking-[-0.02em] text-[#081e39] hover:text-[#124dce] transition-colors"
                    >
                      <span>{project.name}</span>
                      <ArrowRight className="w-4 h-4 opacity-0 -translate-x-1 group-hover/title:opacity-100 group-hover/title:translate-x-0 text-[#124dce] transition-all" />
                    </Link>
                    <p className="text-xs sm:text-sm text-[#465c72] mt-1 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                </div>

                {/* Location */}
                <div className="md:col-span-2 pl-9 md:pl-0">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[#65798e] md:hidden mb-0.5">
                    Location
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#081e39]">
                    <MapPin className="w-3.5 h-3.5 text-[#124dce]" />
                    {project.location}
                  </span>
                </div>

                {/* Stage with Status Dot */}
                <div className="md:col-span-2 pl-9 md:pl-0">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[#65798e] md:hidden mb-0.5">
                    Stage
                  </span>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#081e39]">
                    <span className={cn("w-2.5 h-2.5 rounded-full flex-shrink-0", project.dotColor)} />
                    {project.stage}
                  </span>
                </div>

                {/* Right Actions: Project Page Link + Arghandab Website Hover Preview */}
                <div className="md:col-span-3 pl-9 md:pl-0 flex flex-wrap md:justify-end items-center gap-3">
                  {project.externalUrl && project.previewImage && (
                    <div className="group/preview relative inline-block">
                      <a
                        href={project.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${project.name} (${project.previewDomain})`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-[#061e39] hover:text-white bg-[#eff4f8] hover:bg-[#124dce] border border-[#c3cfdb] hover:border-[#124dce] transition-colors"
                      >
                        <span>Site</span>
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover/preview:translate-x-0.5 group-hover/preview:-translate-y-0.5 transition-transform" />
                      </a>

                      {/* Floating Website Preview Popover on Hover */}
                      <div className="pointer-events-none absolute bottom-full right-0 mb-3 w-72 sm:w-80 z-50 opacity-0 scale-95 translate-y-2 group-hover/preview:opacity-100 group-hover/preview:scale-100 group-hover/preview:translate-y-0 transition-all duration-200 ease-out origin-bottom-right">
                        <div className="overflow-hidden border border-[#c3cfdb] bg-white shadow-2xl">
                          <div className="flex items-center gap-1.5 px-3 py-2 bg-[#eff4f8] border-b border-[#dde4ed]">
                            <span className="w-2 h-2 rounded-full bg-[#e92332]/70" />
                            <span className="w-2 h-2 rounded-full bg-[#ffbd43]" />
                            <span className="w-2 h-2 rounded-full bg-[#078366]/80" />
                            <span className="ml-2 text-[10px] font-mono text-[#4e647b] truncate">
                              {project.previewDomain}
                            </span>
                          </div>
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#061e39]">
                            <img
                              src={project.previewImage}
                              alt={`Preview of ${project.previewDomain}`}
                              className="w-full h-full object-cover object-top"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#124dce] hover:text-[#00379a] transition-colors group/view"
                  >
                    <span>View details</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/view:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TECHNOLOGY & OPERATIONS (Split Section with Hamedia Agency Global Presence) */}
      <section id="capability" className="py-20 sm:py-28 bg-white border-b border-[#dde4ed]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <div className="relative aspect-[3/2] w-full overflow-hidden border border-[#dde4ed] bg-[#061e39]">
                <img
                  src="/images/operations-afghan.jpg"
                  alt="Hamedia Agency Operations & Engineering in Kabul"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <SectionTag label="TECHNOLOGY & OPERATIONS" />
              <h2 className="text-3xl sm:text-5xl font-bold leading-[1.06] tracking-[-0.035em] text-[#081e39] mb-6">
                What we bring to a project
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#465c72] mb-8">
                A venture can need more than equipment and land. <strong className="text-[#081e39]">Hamedia Agency</strong> offers software development, remote operations, creative production, and marketing services that project teams across the <strong className="text-[#081e39]">US, Philippines, and Kabul</strong> can draw on as they grow.
              </p>

              <div className="flex flex-wrap items-center gap-5">
                <Link
                  href="/systems"
                  className="inline-flex items-center text-sm font-bold text-[#081e39] hover:text-[#124dce] transition-colors group"
                >
                  See how systems fit
                  <ArrowRight className="ml-1.5 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center px-4 py-2 text-sm font-bold text-[#124dce] hover:text-white bg-white hover:bg-[#124dce] border border-[#081e39] hover:border-[#124dce] transition-colors group"
                >
                  Browse Agency services
                  <ArrowRight className="ml-1.5 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ABOUT HAMEDIA (Pale Slate #eff4f8 — Registered Afghan Company & Pilot-First Model) */}
      <section id="about" className="py-20 sm:py-28 bg-[#eff4f8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-14">
            <div className="lg:col-span-5">
              <SectionTag label="ABOUT HAMEDIA" />
              <h2 className="text-3xl sm:text-5xl font-bold leading-[1.06] tracking-[-0.035em] text-[#081e39]">
                An Afghan company with a hands-on role.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm sm:text-base leading-relaxed text-[#465c72]">
                Hamedia Investments is registered in Afghanistan and takes a direct, hands-on operating role in every venture we develop. Instead of managing from a distance, our local teams build and run projects directly on the ground.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#465c72]">
                We use <strong className="text-[#081e39]">Arghandab Dairy Farm</strong> as our operating pilot—testing livestock management, local staffing, milk processing, and on-site energy in real conditions before replicating the model across <strong className="text-[#081e39]">Mazar</strong> and <strong className="text-[#081e39]">Kabul</strong>. In parallel, we are developing national <strong className="text-[#081e39]">Business Licensing Software</strong> and evaluating municipal waste-to-energy through <strong className="text-[#081e39]">Kabul City Biogas</strong>.
              </p>

              {/* Arghandab Direct Link with Hover Website Preview */}
              <div className="pt-3 flex flex-wrap items-center gap-6">
                <div className="group/aboutpreview relative inline-block">
                  <a
                    href="https://arghandabdairy.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm font-bold text-[#124dce] hover:text-[#00379a] transition-colors"
                  >
                    Inside Arghandab Dairy Farm
                    <ArrowUpRight className="ml-1.5 w-4 h-4 group-hover/aboutpreview:translate-x-0.5 group-hover/aboutpreview:-translate-y-0.5 transition-transform" />
                  </a>

                  {/* Floating Website Preview Popover on Hover */}
                  <div className="pointer-events-none absolute bottom-full left-0 mb-3 w-72 sm:w-80 z-50 opacity-0 scale-95 translate-y-2 group-hover/aboutpreview:opacity-100 group-hover/aboutpreview:scale-100 group-hover/aboutpreview:translate-y-0 transition-all duration-200 ease-out origin-bottom-left">
                    <div className="overflow-hidden border border-[#c3cfdb] bg-white shadow-2xl">
                      <div className="flex items-center gap-1.5 px-3 py-2 bg-[#eff4f8] border-b border-[#dde4ed]">
                        <span className="w-2 h-2 rounded-full bg-[#e92332]/70" />
                        <span className="w-2 h-2 rounded-full bg-[#ffbd43]" />
                        <span className="w-2 h-2 rounded-full bg-[#078366]/80" />
                        <span className="ml-2 text-[10px] font-mono text-[#4e647b] truncate">
                          arghandabdairy.com
                        </span>
                      </div>
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#061e39]">
                        <img
                          src="/images/arghandab-preview.png"
                          alt="Preview of arghandabdairy.com"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <Link
                  href="/company/leadership"
                  className="inline-flex items-center text-sm font-bold text-[#081e39] hover:text-[#124dce] transition-colors group"
                >
                  Leadership and responsibilities
                  <ArrowRight className="ml-1.5 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>

          {/* 3-Pillar Operational Grounding Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-[#dde4ed]">
            <div className="bg-white border border-[#dde4ed] p-6">
              <span className="font-mono text-xs font-bold text-[#124dce]">01 · REGISTERED LOCALLY</span>
              <h3 className="text-base font-bold text-[#081e39] mt-2 mb-2">Afghan Registration &amp; Presence</h3>
              <p className="text-xs leading-relaxed text-[#465c72]">
                Operating directly inside Afghanistan with on-the-ground teams in Kabul and Kandahar, coordinated with offices in the US and Philippines.
              </p>
            </div>
            <div className="bg-white border border-[#dde4ed] p-6">
              <span className="font-mono text-xs font-bold text-[#124dce]">02 · PILOT-FIRST EXECUTION</span>
              <h3 className="text-base font-bold text-[#081e39] mt-2 mb-2">Arghandab Proof of Operations</h3>
              <p className="text-xs leading-relaxed text-[#465c72]">
                Validating herd health, local staffing, milk processing, and farm energy at Arghandab Dairy Farm before scaling to Mazar and Kabul.
              </p>
            </div>
            <div className="bg-white border border-[#dde4ed] p-6">
              <span className="font-mono text-xs font-bold text-[#124dce]">03 · PRACTICAL SECTORS</span>
              <h3 className="text-base font-bold text-[#081e39] mt-2 mb-2">Essential Everyday Infrastructure</h3>
              <p className="text-xs leading-relaxed text-[#465c72]">
                Focused strictly on real local needs—simpler public licensing software, fresh regional dairy production, and dependable clean power.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PARTNER WITH HAMEDIA (Brand Blue #104cca Banner) */}
      <section id="partner" className="bg-[#104cca] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white mb-3">
              Partner with Hamedia
            </h2>
            <p className="text-sm sm:text-base text-[#dce5f0] leading-relaxed">
              Discuss a project in our Afghanistan portfolio or share a new operational opportunity with our team.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => openModal("inquiry")}
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-bold bg-white hover:bg-[#eff4f8] text-[#061e39] transition-colors group"
            >
              General &amp; partner inquiries
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <button
              type="button"
              onClick={() => openModal("proposal")}
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-bold border border-white/40 hover:border-white hover:bg-white/10 text-white transition-colors group"
            >
              Propose a project
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* INTERACTIVE INQUIRY / PROPOSAL MODAL */}
      {modalMode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061e39]/70 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-[#dde4ed] w-full max-w-lg p-6 sm:p-8 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setModalMode(null)}
              aria-label="Close modal"
              className="absolute top-5 right-5 p-1.5 text-[#4e647b] hover:text-[#081e39] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {!submitted ? (
              <form onSubmit={handleModalSubmit} className="space-y-4">
                <div className="mb-4">
                  <div className="w-[29px] h-[3px] bg-[#ffbd43] mb-2.5" />
                  <h3 className="text-2xl font-bold tracking-[-0.02em] text-[#081e39]">
                    {modalMode === "inquiry" ? "Partner & project inquiry" : "Propose a project"}
                  </h3>
                  <p className="text-xs text-[#4e647b] mt-1">
                    Or email us directly at{" "}
                    <a href="mailto:info@hamediaagency.com" className="font-semibold text-[#124dce] hover:underline">
                      info@hamediaagency.com
                    </a>
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#081e39] mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Full name"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#c3cfdb] text-[#081e39] focus:outline-none focus:border-[#124dce]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#081e39] mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="you@organization.com"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#c3cfdb] text-[#081e39] focus:outline-none focus:border-[#124dce]"
                  />
                </div>

                {modalMode === "inquiry" ? (
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#081e39] mb-1">
                      Project
                    </label>
                    <select
                      value={formState.project}
                      onChange={(e) => setFormState({ ...formState, project: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#c3cfdb] text-[#081e39] bg-white focus:outline-none focus:border-[#124dce]"
                    >
                      {PROJECTS.map((p) => (
                        <option key={p.index} value={p.name}>
                          {p.name} ({p.location})
                        </option>
                      ))}
                      <option value="General Afghanistan Portfolio">
                        General Afghanistan Portfolio
                      </option>
                    </select>
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#081e39] mb-1">
                      Proposed project &amp; location
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.proposalTitle}
                      onChange={(e) => setFormState({ ...formState, proposalTitle: e.target.value })}
                      placeholder="e.g., Cold Storage Facility — Herat"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#c3cfdb] text-[#081e39] focus:outline-none focus:border-[#124dce]"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#081e39] mb-1">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Tell us about your inquiry or proposal..."
                    className="w-full px-3.5 py-2.5 text-sm border border-[#c3cfdb] text-[#081e39] focus:outline-none focus:border-[#124dce] resize-none"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setModalMode(null)}
                    className="px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#4e647b] hover:text-[#081e39]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#124dce] hover:bg-[#00379a] text-white transition-colors"
                  >
                    Send inquiry
                    <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            ) : (
              <div className="py-8 text-center">
                <CheckCircle2 className="w-12 h-12 text-[#078366] mx-auto mb-3" />
                <h3 className="text-xl font-bold text-[#081e39] mb-2">Inquiry Sent</h3>
                <p className="text-sm text-[#465c72] mb-6">
                  Thank you, <strong>{formState.name}</strong>. Our team will follow up at{" "}
                  <strong>{formState.email}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setModalMode(null)}
                  className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#061e39] text-white hover:bg-[#124dce] transition-colors"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
