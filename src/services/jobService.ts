import { Job, JobWithScore, UserPreferences } from '../types';

interface RemotiveJob {
  id: number;
  title: string;
  company_name: string;
  salary?: string;
  candidate_required_location?: string;
  url: string;
  description?: string;
  tags?: string[];
}

interface ArbeitnowJob {
  slug: string;
  title: string;
  company_name: string;
  location?: string;
  remote?: boolean;
  url: string;
  description?: string;
  tags?: string[];
}

interface RemoteOKJob {
  id: string;
  position: string;
  company: string;
  location?: string;
  tags?: string[];
  url: string;
  description?: string;
}

interface MuseJob {
  id: number;
  name: string;
  company: {
    name: string;
  };
  locations?: Array<{ name: string }>;
  refs?: {
    landing_page?: string;
  };
  categories?: Array<{ name: string }>;
}

async function fetchRemotiveJobs(): Promise<Job[]> {
  try {
    const response = await fetch(
      'https://remotive.com/api/remote-jobs?category=software-dev&limit=20'
    );
    const data = await response.json();

    return (data.jobs || []).map((job: RemotiveJob) => ({
      id: `remotive-${job.id}`,
      title: job.title,
      company: job.company_name,
      salary: job.salary,
      location: job.candidate_required_location,
      remote: true,
      url: job.url,
      description: job.description,
      tags: job.tags || [],
      source: 'Remotive',
    }));
  } catch (error) {
    console.error('Error fetching Remotive jobs:', error);
    return [];
  }
}

async function fetchArbeitnowJobs(): Promise<Job[]> {
  try {
    const response = await fetch('https://arbeitnow.com/api/job-board-api');
    const data = await response.json();

    return (data.data || []).slice(0, 20).map((job: ArbeitnowJob) => ({
      id: `arbeitnow-${job.slug}`,
      title: job.title,
      company: job.company_name,
      location: job.location,
      remote: job.remote ?? true,
      url: job.url,
      description: job.description,
      tags: job.tags || [],
      source: 'Arbeitnow',
    }));
  } catch (error) {
    console.error('Error fetching Arbeitnow jobs:', error);
    return [];
  }
}

async function fetchRemoteOKJobs(): Promise<Job[]> {
  try {
    const response = await fetch('https://remoteok.com/api');
    const data = await response.json();

    return data
      .filter((job: RemoteOKJob) => job.id)
      .slice(0, 20)
      .map((job: RemoteOKJob) => ({
        id: `remoteok-${job.id}`,
        title: job.position,
        company: job.company,
        location: job.location,
        remote: true,
        url: job.url,
        description: job.description,
        tags: job.tags || [],
        source: 'RemoteOK',
      }));
  } catch (error) {
    console.error('Error fetching RemoteOK jobs:', error);
    return [];
  }
}

async function fetchMuseJobs(): Promise<Job[]> {
  try {
    const response = await fetch(
      'https://www.themuse.com/api/public/jobs?category=Software%20Engineer&level=Mid%20Level&page=1'
    );
    const data = await response.json();

    return (data.results || []).map((job: MuseJob) => ({
      id: `muse-${job.id}`,
      title: job.name,
      company: job.company.name,
      location: job.locations?.[0]?.name,
      remote: job.locations?.[0]?.name?.toLowerCase().includes('remote') ?? false,
      url: job.refs?.landing_page || `https://www.themuse.com/jobs/${job.id}`,
      tags: job.categories?.map(c => c.name) || [],
      source: 'The Muse',
    }));
  } catch (error) {
    console.error('Error fetching Muse jobs:', error);
    return [];
  }
}

function calculateMatchScore(job: Job, preferences: UserPreferences): number {
  let score = 0;
  const maxScore = 100;

  const jobText = `${job.title} ${job.description || ''} ${job.tags?.join(' ') || ''}`.toLowerCase();

  const skillMatches = preferences.skills.filter(skill =>
    jobText.includes(skill.toLowerCase())
  ).length;
  const skillScore = Math.min((skillMatches / preferences.skills.length) * 40, 40);
  score += skillScore;

  const titleMatches = preferences.jobTitles.some(title =>
    job.title.toLowerCase().includes(title.toLowerCase())
  );
  score += titleMatches ? 30 : 0;

  if (job.remote) {
    score += 15;
  }

  const locationMatch = preferences.location.toLowerCase().includes('remote') && job.remote;
  score += locationMatch ? 15 : 5;

  return Math.min(Math.round(score), maxScore);
}

export async function fetchAllJobs(
  preferences: UserPreferences
): Promise<JobWithScore[]> {
  const [remotiveJobs, arbeitnowJobs, remoteOKJobs, museJobs] = await Promise.all([
    fetchRemotiveJobs(),
    fetchArbeitnowJobs(),
    fetchRemoteOKJobs(),
    fetchMuseJobs(),
  ]);

  const allJobs = [...remotiveJobs, ...arbeitnowJobs, ...remoteOKJobs, ...museJobs];

  const jobsWithScores: JobWithScore[] = allJobs.map(job => ({
    ...job,
    matchScore: calculateMatchScore(job, preferences),
  }));

  return jobsWithScores.sort((a, b) => b.matchScore - a.matchScore);
}
