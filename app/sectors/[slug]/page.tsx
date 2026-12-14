import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { PROJECTS } from "@/lib/projects";
import { cn } from "@/lib/utils";

const SECTOR_CONFIG = {
  technology: {
    title: "Technology & Systems",
    eyebrow: "Venture Sector · Digital Infrastructure",
    lead: "Software designed to simplify public services, regulatory licensing, and day-to-day operational visibility in Afghanistan.",
    image: "/images/sector-tech.jpg",
    filterKey: "Technology" as const,
    focus: [
      "Digitizing multi-step government licensing applications into unified portals and staff review queues.",
      "Connecting field operations, bookkeeping, and inventory logs into auditable cloud dashboards.",
      "Supporting local teams with 24/7 engineering and technical support from Hamedia Agency.",
    ],
  },
  agriculture: {
    title: "Agriculture & Dairy",
    eyebrow: "Venture Sector · Food & Livestock",
    lead: "Operating Arghandab Dairy Farm in Kandahar and developing regional dairy hubs in Mazar and Kabul to strengthen domestic food supply.",
    image: "/images/sector-agriculture.jpg",
    filterKey: "Agriculture" as const,
    focus: [
      "Proving herd health, milk processing, staffing, and farm power at the 14-jerib Arghandab pilot.",
      "Planning large-scale regional dairy facilities on allocated land in Mazar (163 jeribs) and Kabul (130 jeribs).",
      "Reconciling daily milk collection, cold storage, and deliveries through disciplined bookkeeping.",
    ],
  },
  energy: {
    title: "Energy & Infrastructure",
    eyebrow: "Venture Sector · Clean Local Power",
    lead: "Evaluating and developing dependable local power—from on-site farm solar and biogas to municipal waste-to-energy in Kabul.",
    image: "/images/sector-energy.jpg",
    filterKey: "Energy" as const,
    focus: [
      "Assessing city-scale organic waste supply, plant siting, and energy off-take for Kabul City Biogas.",
      "Pairing supplemental solar generation, battery storage, and farm biogas with dairy processing at Arghandab.",
      "Documenting technical feasibility milestones before committing construction capital.",
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(SECTOR_CONFIG).map((slug) => ({ slug }));
}

export default async function SectorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sector = SECTOR_CONFIG[slug as keyof typeof SECTOR_CONFIG];
  if (!sector) notFound();

  const sectorProjects = PROJECTS.filter((p) => p.sector === sector.filterKey);

  return (
    <div className="w-full bg-white text-[#081e39] font-sans">
      <section className="relative bg-[#061e39] text-white py-20 sm:py-24 overflow-hidden">
        <div
          className="absolute inset-y-0 right-0 w-full lg:w-[50%] bg-cover bg-center opacity-30 lg:opacity-75 pointer-events-none"
          style={{ backgroundImage: `url('${sector.image}')` }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, #061e39 0%, #061e39 48%, rgba(6,30,57,0.72) 72%, rgba(6,30,57,0.35) 100%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/#sectors"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#ccdae8] hover:text-[#ffbd43] transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to sectors</span>
          </Link>
          <div className="max-w-2xl">
            <div className="w-[29px] h-[3px] bg-[#ffbd43] mb-3" />
            <span className="block text-[12px] font-bold uppercase tracking-[1.6px] text-[#ccdae8] mb-4">
              {sector.eyebrow}
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-[-0.035em] text-white mb-6">
              {sector.title}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#dce5f0]">
              {sector.lead}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#eff4f8] border-b border-[#dde4ed]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="block text-[12px] font-bold uppercase tracking-[1.6px] text-[#124dce] mb-6">
            Operational Priorities
          </span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sector.focus.map((item, idx) => (
              <div key={idx} className="bg-white border border-[#dde4ed] p-6">
                <span className="font-mono text-xs font-bold text-[#124dce]">0{idx + 1}</span>
                <p className="text-sm leading-relaxed text-[#081e39] mt-2">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <div className="w-[29px] h-[3px] bg-[#ffbd43] mb-3" />
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#081e39]">
                Projects in {sector.title}
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center text-sm font-bold text-[#124dce] hover:text-[#00379a]"
            >
              Explore Agency support <ArrowRight className="ml-1.5 w-4 h-4" />
            </Link>
          </div>

          <div className="divide-y divide-[#dde4ed] border-t border-b border-[#dde4ed]">
            {sectorProjects.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="group py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-[#eff4f8]/60 px-3 transition-colors"
              >
                <div className="md:col-span-6 flex items-baseline gap-4">
                  <span className="font-mono text-xs font-bold text-[#65798e]">{p.index}</span>
                  <div>
                    <h3 className="text-lg font-bold text-[#081e39] group-hover:text-[#124dce] transition-colors">
                      {p.name}
                    </h3>
                    <p className="text-xs text-[#465c72] mt-1">{p.summary}</p>
                  </div>
                </div>
                <div className="md:col-span-2 text-sm font-semibold text-[#081e39] inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#124dce]" />
                  {p.location}
                </div>
                <div className="md:col-span-2 text-sm font-semibold text-[#081e39] inline-flex items-center gap-2">
                  <span className={cn("w-2.5 h-2.5 rounded-full", p.dotColor)} />
                  {p.stage}
                </div>
                <div className="md:col-span-2 flex md:justify-end text-xs font-bold text-[#124dce]">
                  View project <ArrowRight className="ml-1 w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
