export type ExperienceItem = {
  id?: string;
  title: string;
  company: string;
  startDate?: string;
  endDate?: string;
  description?: string;
};

export type EducationItem = {
  id?: string;
  school: string;
  degree: string;
  fieldOfStudy?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
};

export type UserDto = {
  id: string;
  linkedinId: string;
  name: string;
  email: string | null;
  avatar: string | null;
  createdAt: string;
};

export type ProfileDto = {
  id: string;
  headline: string | null;
  summary: string | null;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: string[];
  updatedAt: string;
};

export type ProfileMeResponse = {
  user: UserDto;
  profile: ProfileDto | null;
};
