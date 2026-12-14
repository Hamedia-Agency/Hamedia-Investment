import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function SystemsPage() {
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
              Operating Capabilities
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-[-0.035em] text-white mb-6">
              Technology &amp; systems
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#dce5f0]">
              Our licensing project puts software at the center of a public service. In other ventures, technology can help managers spot a problem and assign the next action.
            </p>
          </div>
        </div>
      </section>

      {/* One application, three workspaces */}
      <section className="py-20 bg-white border-b border-[#dde4ed]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="w-[29px] h-[3px] bg-[#ffbd43] mb-3" />
              <span className="block text-[12px] font-bold uppercase tracking-[1.6px] text-[#124dce] mb-2">
                Software in Development
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#081e39]">
                One application, three workspaces
              </h2>
            </div>
            <Link
              href="/projects/licensing"
              className="inline-flex items-center text-sm font-bold text-[#124dce] hover:text-[#00379a] transition-colors"
            >
              Explore the project
              <ArrowRight className="ml-1.5 w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-[#dde4ed] p-7 bg-white">
              <span className="font-mono text-xs font-bold text-[#124dce]">01</span>
              <h3 className="text-xl font-bold text-[#081e39] mt-2 mb-3">
                Applicant portal
              </h3>
              <p className="text-sm leading-relaxed text-[#465c72]">
                A business owner submits documents, checks progress, and responds to requests for corrections.
              </p>
            </div>
            <div className="border border-[#dde4ed] p-7 bg-white">
              <span className="font-mono text-xs font-bold text-[#124dce]">02</span>
              <h3 className="text-xl font-bold text-[#081e39] mt-2 mb-3">
                Staff operations center
              </h3>
              <p className="text-sm leading-relaxed text-[#465c72]">
                A reviewer opens the application, checks the documents, and routes the case to the next responsible person.
              </p>
            </div>
            <div className="border border-[#dde4ed] p-7 bg-white">
              <span className="font-mono text-xs font-bold text-[#124dce]">03</span>
              <h3 className="text-xl font-bold text-[#081e39] mt-2 mb-3">
                Process builder
              </h3>
              <p className="text-sm leading-relaxed text-[#465c72]">
                An administrator configures the sequence of reviews and required information for each license type. These are proposed product functions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Example workflow: Reconciling a day's milk production */}
      <section className="py-20 bg-[#eff4f8] border-b border-[#dde4ed]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="w-[29px] h-[3px] bg-[#ffbd43] mb-3" />
            <span className="block text-[12px] font-bold uppercase tracking-[1.6px] text-[#124dce] mb-2">
              Example Workflow
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#081e39] mb-5">
              Reconciling a day&apos;s milk production
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#465c72] mb-6">
              A farm supervisor can compare liters collected, milk held for processing, and daily deliveries. If the records disagree, a dashboard flags the difference so a team member resolves it against delivery notes before closing the day.
            </p>
            <Link
              href="/projects/arghandab"
              className="inline-flex items-center text-sm font-bold text-[#124dce] hover:text-[#00379a] transition-colors"
            >
              See the operating farm
              <ArrowRight className="ml-1.5 w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[3/2] w-full overflow-hidden border border-[#dde4ed] bg-[#061e39]">
              <img
                src="/images/sector-agriculture.jpg"
                alt="Arghandab Dairy Farm operations"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Where service teams can help */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <div className="w-[29px] h-[3px] bg-[#ffbd43] mb-3" />
            <span className="block text-[12px] font-bold uppercase tracking-[1.6px] text-[#124dce] mb-2">
              Hamedia Agency
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#081e39]">
              Where service teams can help
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border border-[#dde4ed] p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-[#081e39] mb-3">
                  Software, CRM and AI
                </h3>
                <p className="text-sm leading-relaxed text-[#465c72] mb-6">
                  A developer can connect forms to a CRM, automate follow-ups, or use AI to prepare a draft summary for staff review.
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center text-sm font-bold text-[#124dce] hover:text-[#00379a]"
              >
                Explore software engineering
                <ArrowRight className="ml-1.5 w-4 h-4" />
              </Link>
            </div>

            <div className="border border-[#dde4ed] p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-[#081e39] mb-3">
                  People and processes
                </h3>
                <p className="text-sm leading-relaxed text-[#465c72] mb-6">
                  Remote staff across the US, Philippines, and Kabul can coordinate schedules, document procedures, handle support tickets, and prepare records for the manager who owns the decision.
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center text-sm font-bold text-[#124dce] hover:text-[#00379a]"
              >
                Browse all services
                <ArrowRight className="ml-1.5 w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
