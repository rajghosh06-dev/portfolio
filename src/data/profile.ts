import academicsData from "@/data/content/academics.json";
import certificatesData from "@/data/content/certificates.json";
import experiencesData from "@/data/content/experience.json";
import leadershipData from "@/data/content/leadership.json";

export type AcademicRecord = {
  level: string;
  institution: string;
  location: string;
  status?: string;
  graduation: string;
};

export type ExperienceRecord = {
  title: string;
  details: string[];
};

export type CredentialRecord = {
  title: string;
  description: string;
};

export type LeadershipRecord = {
  organization: string;
  role: string;
  period: string;
  status: "Current" | "Past";
  summary: string;
  note?: string;
};

type AcademicsFile = {
  academics: AcademicRecord[];
};

type CertificatesFile = {
  certificates: CredentialRecord[];
  workshops: CredentialRecord[];
};

type ExperienceFile = {
  experiences: ExperienceRecord[];
};

type LeadershipFile = {
  leadership: LeadershipRecord[];
};

const academicsFile = academicsData as AcademicsFile;
const certificatesFile = certificatesData as CertificatesFile;
const experienceFile = experiencesData as ExperienceFile;
const leadershipFile = leadershipData as LeadershipFile;

export const academics: AcademicRecord[] = academicsFile.academics;
export const certifications: CredentialRecord[] = certificatesFile.certificates;
export const workshops: CredentialRecord[] = certificatesFile.workshops;
export const experiences: ExperienceRecord[] = experienceFile.experiences;
export const leadership: LeadershipRecord[] = leadershipFile.leadership;
