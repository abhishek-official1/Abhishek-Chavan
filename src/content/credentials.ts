export type Credential = {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  status?: string;
  category: "Education" | "Certificate" | "Training" | "Award";
  skills: readonly string[];
  verifyUrl?: string;
  documentUrl?: string;
  published: boolean;
};

export const credentials: readonly Credential[] = [
  {
    id: profile.education.credentialId,
    title: profile.education.degree,
    issuer: profile.education.institution,
    issued: profile.education.period,
    status: `In progress · CGPA ${profile.education.cgpa}`,
    category: "Education",
    skills: ["Biomedical engineering", "Bioinformatics", "Medical imaging", "Machine learning"],
    published: true,
  },
];
import { profile } from "./profile";

