export interface UserPreferences {
  name: string;
  skills: string[];
  jobTitles: string[];
  experienceYears: number;
  location: string;
  salaryExpectation: number;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  salary?: string;
  location?: string;
  remote: boolean;
  url: string;
  description?: string;
  tags?: string[];
  source: string;
}

export interface JobWithScore extends Job {
  matchScore: number;
}
