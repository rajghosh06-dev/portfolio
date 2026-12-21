import internshipsData from "@/data/content/internships.json";

export type InternshipProjectLink = {
  title: string;
  url: string;
  scope: string;
  description: string;
};

export type InternshipRecord = {
  id: string;
  organization: string;
  programme?: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  projects: InternshipProjectLink[];
};

type InternshipsFile = {
  internships: InternshipRecord[];
};

function isValidHttpsUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function assertValidInternships(records: InternshipRecord[]): InternshipRecord[] {
  const seenIds = new Set<string>();

  for (const record of records) {
    if (!record.id || !record.organization || !record.role || !record.period || !record.summary) {
      throw new Error(`Invalid internship record missing required fields: ${JSON.stringify(record.id)}`);
    }
    if (seenIds.has(record.id)) {
      throw new Error(`Duplicate internship id detected: "${record.id}"`);
    }
    seenIds.add(record.id);

    if (!record.projects.length) {
      throw new Error(`Internship "${record.id}" must include at least one project link.`);
    }

    for (const proj of record.projects) {
      if (!proj.title || !proj.description || !isValidHttpsUrl(proj.url)) {
        throw new Error(`Invalid project link in internship "${record.id}": ${proj.title}`);
      }
    }
  }

  return records;
}

const file = internshipsData as InternshipsFile;

export const internships: InternshipRecord[] = assertValidInternships(file.internships);
