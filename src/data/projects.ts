import projectsData from "@/data/content/projects.json";
import { internships } from "@/data/internships";

export type ProjectCategory =
  | "Software Engineering"
  | "AI & Machine Learning"
  | "Data & Analytics"
  | "Academic Systems"
  | "Open Source"
  | "Developer Tooling";

export type ProjectClassification =
  | "Personal Project"
  | "Academic Project"
  | "Hackathon Project"
  | "Internship Project"
  | "Collaborative Project"
  | "Open-Source Contribution"
  | "Supporting Tooling"
  | "Historical Concept";

export type ProjectTier = "featured" | "additional" | "supporting" | "historical";

export type ProjectTimelineGroup =
  | "currently-building"
  | "personal"
  | "2026"
  | "2025-26"
  | "2025"
  | "foundational"
  | "2024"
  | "supporting";

export type ProjectRelatedLink = {
  label: string;
  url: string;
  internal: boolean;
};

export type Project = {
  slug: string;
  anchorId: string;
  title: string;
  subtitle?: string;
  category: ProjectCategory;
  classification: ProjectClassification;
  tier: ProjectTier;
  timelineGroup: ProjectTimelineGroup;
  featured: boolean;
  sortOrder: number;
  status: string;
  period: string;
  timeframe: string;
  role: string;
  summary: string;
  description: string;
  stack: string[];
  highlights: string[];
  repository?: string;
  demo?: string;
  image?: string;
  note?: string;
  link?: string;
  internshipId?: string;
  suiteGroup?: string;
  relatedLinks?: ProjectRelatedLink[];
  caseStudyAvailable: boolean;
  hasComponentMap?: boolean;
};

type ProjectsFile = {
  projects: Project[];
};

const VALID_CATEGORIES = new Set<ProjectCategory>([
  "Software Engineering",
  "AI & Machine Learning",
  "Data & Analytics",
  "Academic Systems",
  "Open Source",
  "Developer Tooling",
]);

const VALID_CLASSIFICATIONS = new Set<ProjectClassification>([
  "Personal Project",
  "Academic Project",
  "Hackathon Project",
  "Internship Project",
  "Collaborative Project",
  "Open-Source Contribution",
  "Supporting Tooling",
  "Historical Concept",
]);

const VALID_TIMELINE_GROUPS = new Set<ProjectTimelineGroup>([
  "currently-building",
  "personal",
  "2026",
  "2025-26",
  "2025",
  "foundational",
  "2024",
  "supporting",
]);

function isValidExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function assertValidProjects(entries: Project[]): Project[] {
  const seenSlugs = new Set<string>();
  const seenAnchors = new Set<string>();
  const seenOrdersByGroup = new Map<string, Set<number>>();
  const internshipIds = new Set(internships.map((item) => item.id));

  for (const project of entries) {
    if (!project.slug || seenSlugs.has(project.slug)) {
      throw new Error(`Invalid or duplicate project slug: "${project.slug}"`);
    }
    seenSlugs.add(project.slug);

    if (!project.anchorId || seenAnchors.has(project.anchorId)) {
      throw new Error(`Invalid or duplicate project anchorId: "${project.anchorId}"`);
    }
    seenAnchors.add(project.anchorId);

    if (!VALID_CATEGORIES.has(project.category)) {
      throw new Error(`Invalid project category "${project.category}" on "${project.slug}"`);
    }
    if (!VALID_CLASSIFICATIONS.has(project.classification)) {
      throw new Error(
        `Invalid project classification "${project.classification}" on "${project.slug}"`
      );
    }
    if (!VALID_TIMELINE_GROUPS.has(project.timelineGroup)) {
      throw new Error(
        `Invalid timelineGroup "${project.timelineGroup}" on "${project.slug}"`
      );
    }

    let groupOrders = seenOrdersByGroup.get(project.timelineGroup);
    if (!groupOrders) {
      groupOrders = new Set<number>();
      seenOrdersByGroup.set(project.timelineGroup, groupOrders);
    }
    if (groupOrders.has(project.sortOrder)) {
      throw new Error(
        `Duplicate sortOrder ${project.sortOrder} in timelineGroup "${project.timelineGroup}" ("${project.slug}")`
      );
    }
    groupOrders.add(project.sortOrder);

    if (project.repository && !isValidExternalUrl(project.repository)) {
      throw new Error(`Invalid repository URL "${project.repository}" on "${project.slug}"`);
    }
    if (project.demo && !isValidExternalUrl(project.demo)) {
      throw new Error(`Invalid demo URL "${project.demo}" on "${project.slug}"`);
    }

    if (project.internshipId && !internshipIds.has(project.internshipId)) {
      throw new Error(
        `Unknown internshipId "${project.internshipId}" referenced by "${project.slug}"`
      );
    }

    if (project.suiteGroup === "microsoft-elevate-2025-26") {
      if (
        project.timelineGroup !== "2025-26" ||
        project.internshipId !== "microsoft-elevate-2025-26"
      ) {
        throw new Error(
          `Project "${project.slug}" in suiteGroup "microsoft-elevate-2025-26" must belong to timelineGroup "2025-26" and internshipId "microsoft-elevate-2025-26".`
        );
      }
    }

    if (project.suiteGroup === "code-crew-nexus-2026" && project.timelineGroup !== "2026") {
      throw new Error(
        `Project "${project.slug}" in suiteGroup "code-crew-nexus-2026" must belong to timelineGroup "2026".`
      );
    }

    for (const rel of project.relatedLinks ?? []) {
      if (rel.internal) {
        if (!rel.url.startsWith("/")) {
          throw new Error(`Internal relatedLink must start with "/" on "${project.slug}": ${rel.url}`);
        }
      } else if (!isValidExternalUrl(rel.url)) {
        throw new Error(`Invalid external relatedLink "${rel.url}" on "${project.slug}"`);
      }
    }
  }

  return entries;
}

const projectsFile = projectsData as ProjectsFile;

export const projects: Project[] = assertValidProjects(projectsFile.projects);

function bySortOrder(a: Project, b: Project): number {
  return a.sortOrder - b.sortOrder;
}

export const currentlyBuildingProjects: Project[] = projects
  .filter((project) => project.timelineGroup === "currently-building")
  .sort(bySortOrder);

export const projects2026: Project[] = projects
  .filter((project) => project.timelineGroup === "2026")
  .sort(bySortOrder);

export const projectTimelineBands: Array<{
  id: ProjectTimelineGroup;
  index: string;
  label: string;
  title: string;
  description?: string;
}> = [
  {
    id: "currently-building",
    index: "01",
    label: "Active Build",
    title: "Currently Building",
  },
  {
    id: "personal",
    index: "02",
    label: "Personal",
    title: "Personal Projects",
    description:
      "Independent personal software projects separate from active development and academic coursework.",
  },
  {
    id: "2026",
    index: "03",
    label: "2026",
    title: "2026 Projects",
    description:
      "Hackathon work, academic programme work, PBL deliverables, and internship engineering in 2026. Repository update dates and automated data refreshes are distinguished from core development periods.",
  },
  {
    id: "2025-26",
    index: "04",
    label: "2025–26 Suite",
    title: "2025–26 Internship Projects",
    description:
      "Three separate project outputs delivered under the December 2025 – January 2026 Microsoft Elevate & AICTE internship—grouped together while preserving individual repositories and scopes.",
  },
  {
    id: "2025",
    index: "05",
    label: "2025",
    title: "2025 Academic & Software Projects",
  },
  {
    id: "foundational",
    index: "06",
    label: "Foundational",
    title: "Foundational Programming & Technical Experiments",
    description:
      "Compact coursework exercises and learning notebooks kept distinct in scale from larger software engineering builds.",
  },
  {
    id: "2024",
    index: "07",
    label: "2024",
    title: "2024 Historical Projects",
  },
  {
    id: "supporting",
    index: "08",
    label: "Tooling",
    title: "Supporting Developer Tooling",
    description:
      "Ongoing coursework organization and documentation automation maintained outside the general project archive.",
  },
];
