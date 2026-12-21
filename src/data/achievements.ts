import achievementsData from "@/data/content/achievements.json";

export type AchievementContextFact = {
  label: string;
  value: string;
};

export type PaperReviewCompetitionRecord = {
  title: string;
  recognition: string;
  attribution: string;
  date: string;
  programmeContext: string;
  summary: string;
  contextFacts: AchievementContextFact[];
  note: string;
};

export type ProgrammeCoordinator = {
  name: string;
  role: string;
};

export type ProgrammeCurriculumGroup = {
  id: string;
  title: string;
  topics: string[];
};

export type WinterSchoolAchievementRecord = {
  programmeName: string;
  officialTitle: string;
  organizer: string;
  host: string;
  campus: string;
  venue: string;
  dates: string;
  participation: string;
  certificateStatus: string;
  summary: string;
  format: string[];
  coordinators: ProgrammeCoordinator[];
  curriculumGroups: ProgrammeCurriculumGroup[];
};

export type SihRecognitionRecord = {
  title: string;
  recognition: string;
  project: string;
  year: string;
  summary: string;
  note: string;
};

export type CertificationItem = {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  recognition?: string;
  topics?: string[];
  description: string;
};

type AchievementsFile = {
  paperReviewCompetition: PaperReviewCompetitionRecord;
  winterSchool: WinterSchoolAchievementRecord;
  sih2024: SihRecognitionRecord;
  certifications: CertificationItem[];
};

function assertValidAchievements(file: AchievementsFile): AchievementsFile {
  if (!file.paperReviewCompetition?.title || !file.paperReviewCompetition.recognition) {
    throw new Error("Missing required paperReviewCompetition fields.");
  }
  if (!file.winterSchool?.programmeName || !file.winterSchool.officialTitle || !file.winterSchool.dates) {
    throw new Error("Missing required winterSchool fields.");
  }
  if (!file.sih2024?.title || !file.sih2024.recognition) {
    throw new Error("Missing required sih2024 fields.");
  }

  const seenCertIds = new Set<string>();
  for (const cert of file.certifications) {
    if (!cert.id || !cert.title || !cert.issuer || !cert.description) {
      throw new Error(`Invalid certification entry missing required fields: ${cert.id}`);
    }
    if (seenCertIds.has(cert.id)) {
      throw new Error(`Duplicate certification id detected: "${cert.id}"`);
    }
    seenCertIds.add(cert.id);
  }

  return file;
}

const validated = assertValidAchievements(achievementsData as AchievementsFile);

export const paperReviewCompetition: PaperReviewCompetitionRecord = validated.paperReviewCompetition;
export const winterSchoolProgramme: WinterSchoolAchievementRecord = validated.winterSchool;
export const sih2024Recognition: SihRecognitionRecord = validated.sih2024;
export const achievementCertifications: CertificationItem[] = validated.certifications;
