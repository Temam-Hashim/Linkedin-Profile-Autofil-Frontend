import type { EducationItem, ExperienceItem } from "@/types/profile";

export function computeCompleteness(input: {
  headline: string;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: string[];
}): number {
  let score = 0;
  const weights = [12, 22, 22, 14, 15, 15] as const;

  if (input.headline.trim().length > 0) score += weights[0];
  if (input.summary.trim().length > 20) score += weights[1];
  if (input.experience.some((e) => e.title.trim() && e.company.trim())) score += weights[2];
  if (input.education.some((e) => e.school.trim() && e.degree.trim())) score += weights[3];
  if (input.skills.some((s) => s.trim().length > 0)) score += weights[4];
  if (input.summary.trim().length > 120) score += weights[5];

  return Math.min(100, Math.round(score));
}
