import caseStudiesData from "@/data/content/project-case-studies.json";
import { projects, type Project } from "@/data/projects";

export type CaseStudyDiagramId =
  | "axora-architecture"
  | "aeroload-pipeline"
  | "nexus-architecture"
  | "urban-aqi-pipeline"
  | "sva-flow";

export type CaseStudyEvolution = {
  heading: string;
  intro: string;
  predecessorLabel: string;
  predecessorUrl: string;
  points: string[];
  note: string;
};

export type CaseStudyResultsTable = {
  caption: string;
  columns: string[];
  rows: string[][];
  footnote?: string;
};

export type CaseStudyVersionPhase = {
  release: string;
  phase: string;
  date: string;
  scope: string;
  items: string[];
};

export type CaseStudyBacklink = {
  label: string;
  url: string;
};

export type CaseStudyApproach = {
  heading: string;
  body: string;
};

export type CaseStudySubsystem = {
  name: string;
  detail: string;
};

export type CaseStudyChallenge = {
  challenge: string;
  resolution: string;
};

export type CaseStudyVerification = {
  label: string;
  status: string;
  detail: string;
};

export type CaseStudyEvidenceLink = {
  label: string;
  url: string;
};

export type CaseStudyWorkflow = {
  heading: string;
  intro: string;
  responsibilities: string[];
  note: string;
};

export type RawCaseStudy = {
  slug: string;
  subtitle: string;
  diagramId?: CaseStudyDiagramId;
  diagramCaption?: string;
  workflowSection?: CaseStudyWorkflow;
  evolutionSection?: CaseStudyEvolution;
  versionTimeline?: CaseStudyVersionPhase[];
  internshipBacklink?: CaseStudyBacklink;
  resultsTable?: CaseStudyResultsTable;
  problemContext: string[];
  objectives: string[];
  approachSections: CaseStudyApproach[];
  subsystems: CaseStudySubsystem[];
  challenges: CaseStudyChallenge[];
  verification: CaseStudyVerification[];
  limitations: string[];
  evidenceLinks: CaseStudyEvidenceLink[];
  relatedSlugs?: string[];
};

export type ProjectCaseStudy = RawCaseStudy & {
  project: Project;
};

type CaseStudiesFile = {
  caseStudies: RawCaseStudy[];
};

const rawFile = caseStudiesData as CaseStudiesFile;

function assertValidCaseStudies(entries: RawCaseStudy[]): ProjectCaseStudy[] {
  const seen = new Set<string>();
  const projectMap = new Map(projects.map((project) => [project.slug, project]));

  return entries.map((entry) => {
    if (seen.has(entry.slug)) {
      throw new Error(`Duplicate case study slug: "${entry.slug}"`);
    }
    seen.add(entry.slug);

    const project = projectMap.get(entry.slug);
    if (!project) {
      throw new Error(
        `Case study "${entry.slug}" does not match any project in src/data/content/projects.json`
      );
    }

    for (const link of entry.evidenceLinks) {
      if (!/^https?:\/\//.test(link.url)) {
        throw new Error(`Invalid evidence link URL "${link.url}" in case study "${entry.slug}"`);
      }
    }

    if (entry.internshipBacklink && !entry.internshipBacklink.url.startsWith("/")) {
      throw new Error(
        `Invalid internal internshipBacklink URL "${entry.internshipBacklink.url}" in "${entry.slug}"`
      );
    }

    if (entry.evolutionSection && !/^https?:\/\//.test(entry.evolutionSection.predecessorUrl)) {
      throw new Error(
        `Invalid predecessorUrl "${entry.evolutionSection.predecessorUrl}" in "${entry.slug}"`
      );
    }

    return { ...entry, project };
  });
}

export const caseStudies: ProjectCaseStudy[] = assertValidCaseStudies(rawFile.caseStudies);

export const caseStudySlugs: string[] = caseStudies.map((entry) => entry.slug);

for (const project of projects) {
  const actual = caseStudySlugs.includes(project.slug);
  if (project.caseStudyAvailable !== actual) {
    throw new Error(
      `caseStudyAvailable mismatch for "${project.slug}": projects.json says ${project.caseStudyAvailable}, case studies say ${actual}.`
    );
  }
}

export function getCaseStudyBySlug(slug: string): ProjectCaseStudy | undefined {
  return caseStudies.find((entry) => entry.slug === slug);
}

export function hasCaseStudy(slug: string): boolean {
  return caseStudySlugs.includes(slug);
}
