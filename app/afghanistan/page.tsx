import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

export default function WhyAfghanistanPage() {
  return (
    <div className="w-full bg-white text-[#081e39] font-sans">
      <section className="relative bg-[#061e39] text-white py-20 sm:py-24 overflow-hidden">
        <div
          className="absolute inset-y-0 right-0 w-full lg:w-[50%] bg-cover bg-center opacity-30 lg:opacity-70 pointer-events-none"
          style={{ backgroundImage: "url('/images/hero-afghanistan.jpg')" }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, #061e39 0%, #061e39 50%, rgba(6,30,57,0.7) 75%, rgba(6,30,57,0.35) 100%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#ccdae8] hover:text-[#ffbd43] transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to home</span>
          </Link>

          <div className="max-w-2xl">
            <div className="w-[29px] h-[3px] bg-[#ffbd43] mb-3" />
            <span className="block text-[12px] font-bold uppercase tracking-[1.6px] text-[#ccdae8] mb-4">
              Regional Focus
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-[-0.035em] text-white mb-6">
              Why Afghanistan
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#dce5f0]">
              Hamedia focuses on practical operational needs inside Afghanistan—simpler public services, local dairy production, and dependable energy—evaluated project by project with teams on the ground.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-b border-[#dde4ed]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border border-[#dde4ed] p-7">
            <span className="font-mono text-xs font-bold text-[#124dce]">01 · PUBLIC SERVICES</span>
            <h2 className="text-xl font-bold text-[#081e39] mt-2 mb-3">Simpler business registration</h2>
            <p className="text-sm leading-relaxed text-[#465c72] mb-5">
              Clear digital workflows reduce friction for local entrepreneurs and give public reviewers structured case tracking from application to decision.
            </p>
            <Link href="/projects/licensing" className="inline-flex items-center text-xs font-bold text-[#124dce] hover:text-[#00379a]">
              Business Licensing Software <ArrowRight className="ml-1 w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="border border-[#dde4ed] p-7">
            <span className="font-mono text-xs font-bold text-[#124dce]">02 · FOOD SECURITY</span>
            <h2 className="text-xl font-bold text-[#081e39] mt-2 mb-3">Local dairy &amp; livestock</h2>
            <p className="text-sm leading-relaxed text-[#465c72] mb-5">
              Modern dairy operations in Arghandab, Mazar, and Kabul strengthen local fresh milk supply while creating steady rural employment.
            </p>
            <Link href="/projects/arghandab" className="inline-flex items-center text-xs font-bold text-[#124dce] hover:text-[#00379a]">
              Arghandab Dairy Farm <ArrowRight className="ml-1 w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="border border-[#dde4ed] p-7">
            <span className="font-mono text-xs font-bold text-[#124dce]">03 · RELIABLE POWER</span>
            <h2 className="text-xl font-bold text-[#081e39] mt-2 mb-3">Local energy &amp; biogas</h2>
            <p className="text-sm leading-relaxed text-[#465c72] mb-5">
              Unreliable power remains a primary bottleneck for Afghan businesses. On-site farm solar and municipal biogas address energy resilience directly.
            </p>
            <Link href="/projects/biogas" className="inline-flex items-center text-xs font-bold text-[#124dce] hover:text-[#00379a]">
              Kabul City Biogas <ArrowRight className="ml-1 w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#eff4f8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#124dce] mb-2">
              Reference Context
            </span>
            <p className="text-sm leading-relaxed text-[#465c72]">
              External private-sector assessments—including World Bank enterprise surveys in Afghanistan—highlight electricity reliability, agricultural inputs, and administrative clarity as core constraints for domestic firms.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://blogs.worldbank.org/en/opendata/inside-afghanistan-s-private-sector--insights-from-new-enterpris"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-5 py-3 text-xs font-bold bg-white border border-[#c3cfdb] hover:border-[#124dce] text-[#081e39] hover:text-[#124dce] transition-colors"
            >
              World Bank Private Sector Insights
              <ArrowUpRight className="ml-1.5 w-3.5 h-3.5" />
            </a>
            <Link
              href="/company/governance"
              className="inline-flex items-center px-5 py-3 text-xs font-bold bg-[#061e39] hover:bg-[#124dce] text-white transition-colors"
            >
              Governance &amp; risk
              <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
