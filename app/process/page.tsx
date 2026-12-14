import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Assess local needs",
    body: "We start with the people who will use the service. For business licensing, that means understanding what applicants submit and how staff review each case.",
    deliverable: "Stakeholder interviews, local site visits, and operational bottleneck summary.",
  },
  {
    num: "02",
    title: "Plan the venture",
    body: "We separate current assets from proposed spending. At Arghandab, this means distinguishing the operating farm from planned livestock, processing, and power investments.",
    deliverable: "Staged capital estimate, land allocation verification, and phased build schedule.",
  },
  {
    num: "03",
    title: "Build with local teams",
    body: "We work with the people responsible for daily operations to define responsibilities, document procedures, and identify where software can reduce manual work.",
    deliverable: "On-site operating procedures, digital tracking dashboards, and Hamedia Agency support.",
  },
  {
    num: "04",
    title: "Review progress",
    body: "We compare the work completed with the next milestone. For projects under study, the decision may be to revise the plan or wait for stronger evidence.",
    deliverable: "Milestone audit, unit-economics check, and go/no-go scaling decision.",
  },
];

export default function ProcessPage() {
  return (
    <div className="w-full bg-white text-[#081e39] font-sans">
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
              Our Approach
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-[-0.035em] text-white mb-6">
              Venture development process
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#dce5f0]">
              How Hamedia evaluates, pilots, and scales real-asset businesses across Afghanistan without rushing past operational proof.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-b border-[#dde4ed]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-[#dde4ed] border-t border-b border-[#dde4ed]">
          {PROCESS_STEPS.map((s) => (
            <div key={s.num} className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-4 flex items-baseline gap-4">
                <span className="font-mono text-sm font-bold text-[#124dce]">{s.num}</span>
                <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#081e39]">{s.title}</h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm sm:text-base leading-relaxed text-[#465c72]">{s.body}</p>
              </div>
              <div className="lg:col-span-3 bg-[#eff4f8] border border-[#dde4ed] p-4">
                <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#124dce] mb-1">
                  Stage Output
                </span>
                <p className="text-xs leading-relaxed text-[#081e39]">{s.deliverable}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-[#eff4f8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-[#081e39]">See where each project stands today</h2>
            <p className="text-sm text-[#465c72] mt-1">
              Review current stages across all five Afghanistan ventures and our governance standards.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/company/pipeline"
              className="inline-flex items-center px-6 py-3 text-sm font-bold bg-[#124dce] hover:bg-[#00379a] text-white transition-colors"
            >
              Development pipeline <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            <Link
              href="/company/governance"
              className="inline-flex items-center px-6 py-3 text-sm font-bold bg-white border border-[#c3cfdb] hover:border-[#081e39] text-[#081e39] transition-colors"
            >
              Governance &amp; risk <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
