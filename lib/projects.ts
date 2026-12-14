export type SectorFilter = "All" | "Technology" | "Agriculture" | "Energy";

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectData {
  slug: string;
  index: string;
  name: string;
  sector: Exclude<SectorFilter, "All">;
  sectorLabel: string;
  location: string;
  stage: string;
  dotColor: string;
  lead: string;
  summary: string;
  image: string;
  metrics: ProjectMetric[];
  scope: string;
  whatsNext: string;
  agencyWorkflowHeading: string;
  agencyServiceTitle: string;
  agencyServiceBody: string;
  externalUrl?: string;
  previewImage?: string;
  previewDomain?: string;
}

export const PROJECTS: ProjectData[] = [
  {
    slug: "licensing",
    index: "01",
    name: "Business Licensing Software",
    sector: "Technology",
    sectorLabel: "Technology & Systems",
    location: "National",
    stage: "In development",
    dotColor: "bg-[#124dce]",
    lead: "We are developing software to digitize business license registration in Afghanistan. The project brings applicants, government staff, and reviewers into one process.",
    summary:
      "Government-facing digital licensing portal designed to streamline registration, regulatory workflows, and public-sector compliance across Afghanistan.",
    image: "/images/sector-tech.jpg",
    metrics: [
      { value: "3", label: "Proposed software components" },
      { value: "National", label: "Intended scope" },
      { value: "In development", label: "Current phase" },
    ],
    scope:
      "The proposed applicant portal lets business owners submit documents and follow their application. A staff workspace brings cases and review tasks together. A process builder lets administrators define the steps for each license type.",
    whatsNext:
      "Software development and government discussions are underway. The next step is to validate a complete application journey with stakeholders, including corrections, review, and approval. The project has no announced government award or public launch.",
    agencyWorkflowHeading: "From application to decision",
    agencyServiceTitle: "Custom software development",
    agencyServiceBody:
      "A reviewer could return an incomplete file with a reason and a clear next step. Technical support could help applicants resolve upload problems.",
  },
  {
    slug: "arghandab",
    index: "02",
    name: "Arghandab Dairy Farm",
    sector: "Agriculture",
    sectorLabel: "Agriculture & Dairy",
    location: "Arghandab",
    stage: "Operating & expanding",
    dotColor: "bg-[#078366]",
    lead: "Our 14-jerib pilot farm is operating. We are building a larger facility designed to house 500 cows.",
    summary:
      "Flagship integrated dairy and livestock operation testing modern herd management, milk processing, local staffing, and on-site power before national expansion.",
    image: "/images/sector-agriculture.jpg",
    metrics: [
      { value: "14 jeribs", label: "Farm area" },
      { value: "$300,000", label: "Development spending to date" },
      { value: "$2.4 million", label: "Additional capital planned" },
      { value: "500 cows", label: "Planned housing capacity" },
    ],
    scope:
      "The next phase combines additional livestock with on-site milk processing. We also plan to develop farm biogas, supplemental solar generation, and battery storage. The farm biogas project is separate from the city-scale study in Kabul.",
    whatsNext:
      "The next review will compare construction progress with the timing of livestock purchases and processing equipment. Planned spending is a development estimate. The current herd size and any external capital requirement are separate figures.",
    agencyWorkflowHeading: "From milk collection to sales",
    agencyServiceTitle: "Bookkeeping",
    agencyServiceBody:
      "The farm could reconcile production records with daily deliveries and invoices. A bookkeeping team could investigate any discrepancies before month-end.",
    externalUrl: "https://arghandabdairy.com",
    previewImage: "/images/arghandab-preview.png",
    previewDomain: "arghandabdairy.com",
  },
  {
    slug: "mazar",
    index: "03",
    name: "Mazar Dairy Farm",
    sector: "Agriculture",
    sectorLabel: "Agriculture & Dairy",
    location: "Mazar",
    stage: "Site selected",
    dotColor: "bg-[#cc8c19]",
    lead: "Hamedia has received an allocation of 163 jeribs for a dairy development in Mazar. The team is finalizing the business plan.",
    summary:
      "Northern regional dairy production hub replicating the operational blueprint established at Arghandab Dairy Farm.",
    image: "/images/sector-agriculture.jpg",
    metrics: [
      { value: "163 jeribs", label: "Reported land allocation" },
      { value: "Planning", label: "Current phase" },
      { value: "Mazar", label: "Province hub" },
    ],
    scope:
      "The proposed dairy project would bring livestock housing, feed supply, and milk collection together at the selected site. The business plan will define the scale and sequence of construction.",
    whatsNext:
      "The first herd target depends on water availability, feed costs, and access to milk buyers. Any further land allocation will be reported separately once confirmed.",
    agencyWorkflowHeading: "From supplier quotes to a site budget",
    agencyServiceTitle: "Operational support",
    agencyServiceBody:
      "An operations team could compare supplier quotes against specifications and follow up on delivery dates before the plan is approved.",
  },
  {
    slug: "kabul",
    index: "04",
    name: "Kabul Dairy Farm",
    sector: "Agriculture",
    sectorLabel: "Agriculture & Dairy",
    location: "Kabul",
    stage: "Site selected",
    dotColor: "bg-[#cc8c19]",
    lead: "Hamedia has received an allocation of 130 jeribs for a proposed dairy operation in Kabul. The team is finalizing the business plan.",
    summary:
      "Peri-urban dairy supply facility positioned to serve fresh milk and cold-chain demand in the capital region.",
    image: "/images/sector-agriculture.jpg",
    metrics: [
      { value: "130 jeribs", label: "Reported land allocation" },
      { value: "Planning", label: "Current phase" },
      { value: "Kabul", label: "Capital region" },
    ],
    scope:
      "The Kabul plan will assess the cost of producing milk and delivering it to local buyers. Site access, reliable water, and cooling requirements will shape the farm layout and budget.",
    whatsNext:
      "The team will check local supply costs and transport routes before reviewing a construction budget. The current allocation excludes any additional land under discussion.",
    agencyWorkflowHeading: "From buyer interviews to a sales plan",
    agencyServiceTitle: "Telemarketing & sales",
    agencyServiceBody:
      "A sales team could interview local buyers about volume, quality, and delivery times to inform the farm's first production plan.",
  },
  {
    slug: "biogas",
    index: "05",
    name: "Kabul City Biogas",
    sector: "Energy",
    sectorLabel: "Energy & Infrastructure",
    location: "Kabul",
    stage: "Feasibility study",
    dotColor: "bg-[#cc8c19]",
    lead: "We are assessing whether a municipal biogas project can turn a reliable supply of organic waste into useful energy for Kabul.",
    summary:
      "Clean waste-to-energy initiative converting organic and agricultural waste into reliable local biogas power and nutrient-rich fertilizer.",
    image: "/images/sector-energy.jpg",
    metrics: [
      { value: "City scale", label: "Proposed scope" },
      { value: "Feasibility", label: "Current phase" },
      { value: "Kabul", label: "Target municipality" },
    ],
    scope:
      "The study considers where suitable material could come from, how it would reach the facility, where the plant could be located, and who could use the energy produced.",
    whatsNext:
      "The decision to proceed depends on supply reliability, operating costs, demand, and site options. Capacity, construction funding, and municipal agreements remain open.",
    agencyWorkflowHeading: "From site studies to decision records",
    agencyServiceTitle: "Custom software development",
    agencyServiceBody:
      "A shared project workspace could track assumptions, technical review dates, and unresolved questions before a capital decision.",
  },
];

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
