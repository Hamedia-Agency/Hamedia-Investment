import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { PROJECTS } from "@/lib/projects";
import { cn } from "@/lib/utils";

interface InfoBlock {
  tag: string;
  title: string;
  body: string;
  href?: string;
  linkLabel?: string;
  external?: boolean;
}

interface CompanyPageConfig {
  eyebrow: string;
  title: string;
  lead: string;
  blocks: InfoBlock[];
  showPipelineTable?: boolean;
  showLocations?: boolean;
}

const COMPANY_PAGES: Record<string, CompanyPageConfig> = {
  about: {
    eyebrow: "Company",
    title: "Our company",
    lead: "Hamedia Investments is registered in Afghanistan and takes a direct operating role in building technology, agriculture, and clean-energy ventures.",
    blocks: [
      {
        tag: "01 · OPERATING ROLE",
        title: "Hands-on local execution",
        body: "We manage pilot facilities directly—starting with Arghandab Dairy Farm—to prove daily operations, staffing, and economics before scaling to Mazar and Kabul.",
        href: "/projects/arghandab",
        linkLabel: "Explore Arghandab Dairy Farm",
      },
      {
        tag: "02 · CROSS-BORDER SUPPORT",
        title: "Backed by Hamedia Agency",
        body: "Our teams in the United States, the Philippines, and Kabul provide software development, bookkeeping, remote monitoring, and operational support.",
        href: "/services",
        linkLabel: "Browse Agency services",
      },
      {
        tag: "03 · LEADERSHIP & IMPACT",
        title: "Accountable governance",
        body: "Every project is tracked against clear physical milestones, separate asset accounting, and local employment impact.",
        href: "/company/leadership",
        linkLabel: "Leadership & responsibilities",
      },
    ],
  },
  leadership: {
    eyebrow: "Company",
    title: "Leadership & responsibilities",
    lead: "Clear separation between on-the-ground project management in Afghanistan and international operational, financial, and software oversight.",
    blocks: [
      {
        tag: "FIELD OPERATIONS",
        title: "Afghanistan site leadership",
        body: "Local farm supervisors, engineers, and project leads oversee daily livestock care, construction milestones, and stakeholder coordination in Kandahar, Kabul, and Mazar.",
      },
      {
        tag: "GOVERNANCE & OVERSIGHT",
        title: "Risk & milestone reviews",
        body: "Stage-gate reviews compare completed physical work against budgets and local market evidence before authorizing expansion.",
        href: "/company/governance",
        linkLabel: "Governance & risk",
      },
      {
        tag: "SYSTEMS & FINANCE",
        title: "Remote Agency operations",
        body: "Dedicated bookkeeping, software engineering, and monitoring specialists reconcile daily logs and maintain transparent records.",
        href: "/systems",
        linkLabel: "Technology & systems",
      },
    ],
  },
  governance: {
    eyebrow: "Company",
    title: "Governance & risk",
    lead: "Staged capital discipline, clear separation between operating assets and planned expansion, and documented operational accountability.",
    blocks: [
      {
        tag: "ASSET SEPARATION",
        title: "Operating vs. planned spending",
        body: "Current operating assets (such as the 14-jerib Arghandab pilot) are reported separately from planned expansion estimates and feasibility studies.",
      },
      {
        tag: "STAGE-GATE DISCIPLINE",
        title: "Evidence before expansion",
        body: "Projects in feasibility or planning—such as Kabul City Biogas, Mazar Dairy Farm, and Kabul Dairy Farm—advance only when supply, water, and off-take economics are verified.",
        href: "/process",
        linkLabel: "Venture development process",
      },
      {
        tag: "DIGITAL AUDITABILITY",
        title: "Daily operational records",
        body: "Structured logs for milk output, herd tracking, supplier quotes, and licensing workflows support transparent reporting.",
        href: "/company/pipeline",
        linkLabel: "Development pipeline",
      },
    ],
  },
  impact: {
    eyebrow: "Company",
    title: "Development impact",
    lead: "Building essential everyday infrastructure that creates local jobs, strengthens domestic food supply, and modernizes public services in Afghanistan.",
    blocks: [
      {
        tag: "FOOD & LIVELIHOODS",
        title: "Domestic dairy production",
        body: "Expanding modern dairy farming across Arghandab, Mazar, and Kabul builds local veterinary, processing, and agricultural skills.",
        href: "/sectors/agriculture",
        linkLabel: "Agriculture & Dairy sector",
      },
      {
        tag: "PUBLIC EFFICIENCY",
        title: "Transparent business licensing",
        body: "Digital registration workflows reduce paperwork bottlenecks for Afghan entrepreneurs and public-sector reviewers.",
        href: "/projects/licensing",
        linkLabel: "Business Licensing Software",
      },
      {
        tag: "CLEAN ENERGY",
        title: "Local renewable power",
        body: "Evaluating farm-scale solar/biogas and municipal waste-to-energy to provide dependable power for local communities and businesses.",
        href: "/sectors/energy",
        linkLabel: "Energy & Infrastructure sector",
      },
    ],
  },
  careers: {
    eyebrow: "Company",
    title: "Careers",
    lead: "We work with field engineers, agricultural specialists, software developers, and remote operations professionals across Afghanistan, the Philippines, and the United States.",
    blocks: [
      {
        tag: "AFGHANISTAN FIELD TEAMS",
        title: "Site operations & agriculture",
        body: "Farm management, dairy processing technicians, civil engineers, and local project coordinators in Kandahar, Kabul, and Mazar.",
      },
      {
        tag: "ENGINEERING & SYSTEMS",
        title: "Software & digital workflows",
        body: "Full-stack developers, QA specialists, and systems analysts building public licensing portals and operational dashboards.",
      },
      {
        tag: "HOW TO APPLY",
        title: "Connect with Hamedia Agency",
        body: "Send your background and area of focus to info@hamediaagency.com or reach out via the Hamedia Agency contact page.",
        href: "https://www.hamediaagency.com/contact",
        linkLabel: "Contact Hamedia Agency",
        external: true,
      },
    ],
  },
  partners: {
    eyebrow: "Capabilities",
    title: "Partnerships",
    lead: "We collaborate with technical specialists, equipment suppliers, public institutions, and strategic partners aligned on practical, long-term ventures in Afghanistan.",
    blocks: [
      {
        tag: "PROJECT PARTNERS",
        title: "Co-developing local ventures",
        body: "Share a site, feasibility study, or operational initiative in agriculture, clean energy, or digital systems across Afghanistan.",
        href: "/#partner",
        linkLabel: "Propose a project",
      },
      {
        tag: "PUBLIC & TECHNICAL",
        title: "Institutional software & licensing",
        body: "Working with public stakeholders to validate complete digital licensing journeys from submission to review and approval.",
        href: "/projects/licensing",
        linkLabel: "Business Licensing Software",
      },
      {
        tag: "OPERATIONAL SERVICES",
        title: "Hamedia Agency capabilities",
        body: "Partner projects can draw directly on Hamedia Agency's software, bookkeeping, monitoring, and creative teams.",
        href: "/services",
        linkLabel: "Browse Agency services",
      },
    ],
  },
  pipeline: {
    eyebrow: "Ventures",
    title: "Development pipeline",
    lead: "Every project in Hamedia's Afghanistan portfolio is tracked openly by its real operational stage—from feasibility study and site selection to active expansion.",
    showPipelineTable: true,
    blocks: [],
  },
  research: {
    eyebrow: "Insights",
    title: "Research & insights",
    lead: "External enterprise surveys and agricultural studies that inform how Hamedia evaluates practical constraints in Afghanistan.",
    blocks: [
      {
        tag: "WORLD BANK",
        title: "Inside Afghanistan's Private Sector",
        body: "World Bank enterprise survey findings examining electricity reliability, input access, and operational conditions facing Afghan businesses.",
        href: "https://blogs.worldbank.org/en/opendata/inside-afghanistan-s-private-sector--insights-from-new-enterpris",
        linkLabel: "Read World Bank report",
        external: true,
      },
      {
        tag: "FAO RESEARCH",
        title: "Dairy Support & Farmer Field Schools in Afghanistan",
        body: "Food and Agriculture Organization analysis evaluating dairy production support, herd productivity, and local farmer training in Afghanistan.",
        href: "https://www.fao.org/socioeconomic-research-analysis/projects/detail/evaluating-dairy-support-and-farmer-field-schools-in-afghanistan/en",
        linkLabel: "Read FAO study",
        external: true,
      },
      {
        tag: "FIELD PILOT",
        title: "Arghandab Dairy Farm operating lessons",
        body: "How our 14-jerib Kandahar pilot informs land planning, staffing, and energy integration for Mazar and Kabul.",
        href: "/projects/arghandab",
        linkLabel: "View Arghandab Dairy Farm",
      },
    ],
  },
  news: {
    eyebrow: "Insights",
    title: "News & project updates",
    lead: "Status highlights across our five Afghanistan ventures as milestones are verified on the ground.",
    blocks: [
      {
        tag: "OPERATING & EXPANDING",
        title: "Arghandab Dairy Farm expansion planning",
        body: "With the 14-jerib pilot operating, facility build-out plans are underway toward a 500-cow housing capacity with milk processing and on-site power.",
        href: "/projects/arghandab",
        linkLabel: "Read project overview",
      },
      {
        tag: "SITE SELECTED",
        title: "Land allocations confirmed in Mazar (163 jeribs) and Kabul (130 jeribs)",
        body: "Business planning and local buyer/supplier assessments are underway for both northern and capital-region dairy developments.",
        href: "/company/pipeline",
        linkLabel: "View development pipeline",
      },
      {
        tag: "IN DEVELOPMENT",
        title: "Business Licensing Software & Kabul City Biogas",
        body: "Software development continues on the three-workspace licensing platform alongside feasibility assessments for municipal biogas in Kabul.",
        href: "/projects/licensing",
        linkLabel: "Explore licensing project",
      },
    ],
  },
  contact: {
    eyebrow: "Company",
    title: "Contact & global presence",
    lead: "Reach our team across the United States, the Philippines, and Kabul, Afghanistan.",
    showLocations: true,
    blocks: [],
  },
};

export function generateStaticParams() {
  return Object.keys(COMPANY_PAGES).map((slug) => ({ slug }));
}

export default async function CompanySubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = COMPANY_PAGES[slug];
  if (!page) notFound();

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
              {page.eyebrow}
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-[-0.035em] text-white mb-6">
              {page.title}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#dce5f0]">
              {page.lead}
            </p>
          </div>
        </div>
      </section>

      {page.blocks.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {page.blocks.map((b) => (
              <div
                key={b.title}
                className="border border-[#dde4ed] p-7 flex flex-col justify-between bg-white"
              >
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#124dce]">
                    {b.tag}
                  </span>
                  <h2 className="text-xl font-bold text-[#081e39] mt-2 mb-3">
                    {b.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#465c72] mb-6">
                    {b.body}
                  </p>
                </div>
                {b.href &&
                  (b.external ? (
                    <a
                      href={b.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-xs font-bold text-[#124dce] hover:text-[#00379a]"
                    >
                      {b.linkLabel}
                      <ArrowUpRight className="ml-1 w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <Link
                      href={b.href}
                      className="inline-flex items-center text-xs font-bold text-[#124dce] hover:text-[#00379a]"
                    >
                      {b.linkLabel}
                      <ArrowRight className="ml-1 w-3.5 h-3.5" />
                    </Link>
                  ))}
              </div>
            ))}
          </div>
        </section>
      )}

      {page.showPipelineTable && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="divide-y divide-[#dde4ed] border-t border-b border-[#dde4ed]">
              {PROJECTS.map((p) => (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  className="group py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-[#eff4f8]/60 px-3 transition-colors"
                >
                  <div className="md:col-span-5 flex items-baseline gap-4">
                    <span className="font-mono text-xs font-bold text-[#65798e]">{p.index}</span>
                    <div>
                      <h2 className="text-lg font-bold text-[#081e39] group-hover:text-[#124dce] transition-colors">
                        {p.name}
                      </h2>
                      <p className="text-xs text-[#465c72] mt-1">{p.lead}</p>
                    </div>
                  </div>
                  <div className="md:col-span-2 text-xs font-bold uppercase tracking-wider text-[#4e647b]">
                    {p.sector}
                  </div>
                  <div className="md:col-span-2 text-sm font-semibold text-[#081e39] inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#124dce]" />
                    {p.location}
                  </div>
                  <div className="md:col-span-2 text-sm font-semibold text-[#081e39] inline-flex items-center gap-2">
                    <span className={cn("w-2.5 h-2.5 rounded-full", p.dotColor)} />
                    {p.stage}
                  </div>
                  <div className="md:col-span-1 flex md:justify-end text-xs font-bold text-[#124dce]">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {page.showLocations && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border border-[#dde4ed] p-7">
                <MapPin className="w-5 h-5 text-[#124dce] mb-3" />
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#124dce] mb-1">
                  United States
                </span>
                <p className="text-sm font-semibold text-[#081e39] leading-relaxed">
                  18001 Sky Park Circle #J, Irvine, CA 92614
                </p>
              </div>
              <div className="border border-[#dde4ed] p-7">
                <MapPin className="w-5 h-5 text-[#124dce] mb-3" />
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#124dce] mb-1">
                  Philippines
                </span>
                <p className="text-sm font-semibold text-[#081e39] leading-relaxed">
                  Zhang Place, Unit ABC, 4th Floor, Brgy. Manggahan, General Trias, Cavite
                </p>
              </div>
              <div className="border border-[#dde4ed] p-7">
                <MapPin className="w-5 h-5 text-[#124dce] mb-3" />
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#124dce] mb-1">
                  Afghanistan
                </span>
                <p className="text-sm font-semibold text-[#081e39] leading-relaxed">
                  Kabul, Afghanistan
                </p>
              </div>
            </div>

            <div className="bg-[#eff4f8] border border-[#dde4ed] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#124dce] mb-1">
                  Direct Email
                </span>
                <a
                  href="mailto:info@hamediaagency.com"
                  className="inline-flex items-center gap-2 text-xl font-bold text-[#081e39] hover:text-[#124dce]"
                >
                  <Mail className="w-5 h-5 text-[#124dce]" />
                  <span>info@hamediaagency.com</span>
                </a>
              </div>
              <Link
                href="/#partner"
                className="inline-flex items-center px-6 py-3 text-sm font-bold bg-[#124dce] hover:bg-[#00379a] text-white transition-colors"
              >
                Open inquiry form <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
