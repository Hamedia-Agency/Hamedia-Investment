import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Download, MapPin } from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/lib/projects";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const otherProjects = PROJECTS.filter((p) => p.slug !== project.slug);

  return (
    <div className="w-full bg-white text-[#081e39] font-sans">
      {/* Dark Navy Project Hero */}
      <section className="relative bg-[#061e39] text-white overflow-hidden">
        <div
          className="absolute inset-y-0 right-0 w-full lg:w-[52%] bg-cover bg-center opacity-30 lg:opacity-75 pointer-events-none"
          style={{ backgroundImage: `url('${project.image}')` }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, #061e39 0%, #061e39 48%, rgba(6,30,57,0.72) 70%, rgba(6,30,57,0.35) 100%)",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <Link
            href="/#portfolio"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#ccdae8] hover:text-[#ffbd43] transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to portfolio</span>
          </Link>

          <div className="max-w-2xl">
            <div className="w-[29px] h-[3px] bg-[#ffbd43] mb-3" />
            <div className="flex flex-wrap items-center gap-3 text-[12px] font-bold uppercase tracking-[1.6px] text-[#ccdae8] mb-4">
              <span>{project.sectorLabel}</span>
              <span className="text-white/30">·</span>
              <span className="inline-flex items-center gap-1.5 text-white">
                <span className={cn("w-2 h-2 rounded-full", project.dotColor)} />
                {project.stage}
              </span>
              <span className="text-white/30">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#ffbd43]" />
                {project.location}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-[-0.035em] text-white mb-5">
              {project.name}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#dce5f0] mb-8">
              {project.lead}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`/briefs/${project.slug}.pdf`}
                download={`${project.slug}-brief.pdf`}
                className="inline-flex items-center px-6 py-3 text-sm font-bold bg-[#124dce] hover:bg-[#2665e8] text-white transition-colors group"
              >
                <Download className="mr-2 w-4 h-4" />
                Download brief (PDF)
              </a>

              <Link
                href="/#partner"
                className="inline-flex items-center px-5 py-3 text-sm font-bold border border-white/35 hover:border-white text-white hover:bg-white/10 transition-colors group"
              >
                Discuss this project
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>

              {project.externalUrl && project.previewImage && (
                <div className="group/projpreview relative inline-block">
                  <a
                    href={project.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-5 py-3 text-sm font-bold border border-white/35 hover:border-[#ffbd43] text-white hover:text-[#ffbd43] transition-colors"
                  >
                    Visit {project.previewDomain}
                    <ArrowUpRight className="ml-1.5 w-4 h-4 group-hover/projpreview:translate-x-0.5 group-hover/projpreview:-translate-y-0.5 transition-transform" />
                  </a>

                  <div className="pointer-events-none absolute bottom-full left-0 mb-3 w-72 sm:w-80 z-50 opacity-0 scale-95 translate-y-2 group-hover/projpreview:opacity-100 group-hover/projpreview:scale-100 group-hover/projpreview:translate-y-0 transition-all duration-200 ease-out origin-bottom-left">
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
            </div>
          </div>
        </div>
      </section>

      {/* Key Facts Strip */}
      <section className="bg-[#eff4f8] border-b border-[#dde4ed]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <span className="block text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#061e39]">
                  {m.value}
                </span>
                <span className="block text-xs text-[#4e647b] mt-1">
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Scope & What Comes Next */}
      <section className="py-20 bg-white border-b border-[#dde4ed]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-4">
            <div className="w-[29px] h-[3px] bg-[#ffbd43]" />
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#081e39]">
              Project scope
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#465c72]">
              {project.scope}
            </p>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="w-[29px] h-[3px] bg-[#ffbd43]" />
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#081e39]">
              What comes next
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#465c72]">
              {project.whatsNext}
            </p>
          </div>
        </div>
      </section>

      {/* Possible Agency Support */}
      <section className="py-20 bg-[#eff4f8] border-b border-[#dde4ed]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="w-[29px] h-[3px] bg-[#ffbd43] mb-3" />
            <span className="block text-[12px] font-bold uppercase tracking-[1.6px] text-[#124dce] mb-2">
              Possible Agency Support
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[#081e39] mb-4">
              {project.agencyWorkflowHeading}
            </h2>
            <div className="bg-white border border-[#dde4ed] p-6 sm:p-8 mt-6">
              <h3 className="text-lg font-bold text-[#081e39] mb-2">
                {project.agencyServiceTitle}
              </h3>
              <p className="text-sm leading-relaxed text-[#465c72] mb-6">
                {project.agencyServiceBody}
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <Link
                  href="/services"
                  className="inline-flex items-center text-sm font-bold text-[#124dce] hover:text-[#00379a] transition-colors"
                >
                  Browse Agency services
                  <ArrowRight className="ml-1.5 w-4 h-4" />
                </Link>
                <Link
                  href="/systems"
                  className="inline-flex items-center text-sm font-bold text-[#081e39] hover:text-[#124dce] transition-colors"
                >
                  See how systems fit
                  <ArrowRight className="ml-1.5 w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Afghanistan Projects */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="block text-[12px] font-bold uppercase tracking-[1.6px] text-[#4e647b] mb-6">
            Other Projects Across Afghanistan
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherProjects.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="group border border-[#dde4ed] hover:border-[#124dce] p-5 transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-[#65798e]">
                    {p.index} · {p.location}
                  </span>
                  <h3 className="text-base font-bold text-[#081e39] group-hover:text-[#124dce] mt-1.5 mb-2 transition-colors">
                    {p.name}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#4e647b] mt-3">
                  <span className={cn("w-2 h-2 rounded-full", p.dotColor)} />
                  {p.stage}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
