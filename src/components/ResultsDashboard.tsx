import { TrendingUp, Briefcase, Award, ArrowLeft } from 'lucide-react';
import { JobWithScore } from '../types';
import { JobCard } from './JobCard';

interface ResultsDashboardProps {
  jobs: JobWithScore[];
  onBack: () => void;
}

export function ResultsDashboard({ jobs, onBack }: ResultsDashboardProps) {
  const matchedJobs = jobs.filter(job => job.matchScore >= 50);
  const topMatches = jobs.filter(job => job.matchScore >= 80);

  return (
    <div className="max-w-7xl mx-auto">
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        New Search
      </button>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Briefcase className="w-6 h-6" />
            <h3 className="font-semibold">Total Jobs Found</h3>
          </div>
          <p className="text-4xl font-bold">{jobs.length}</p>
        </div>

        <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-6 h-6" />
            <h3 className="font-semibold">Good Matches</h3>
          </div>
          <p className="text-4xl font-bold">{matchedJobs.length}</p>
          <p className="text-sm opacity-90 mt-1">50% match or higher</p>
        </div>

        <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Award className="w-6 h-6" />
            <h3 className="font-semibold">Top Matches</h3>
          </div>
          <p className="text-4xl font-bold">{topMatches.length}</p>
          <p className="text-sm opacity-90 mt-1">80% match or higher</p>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-2">Job Opportunities</h2>
        <p className="text-gray-400">
          Sorted by match score - Higher scores indicate better alignment with your preferences
        </p>
      </div>

      {jobs.length > 0 ? (
        <div className="grid grid-cols-1 gap-6">
          {jobs.map(job => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-12 text-center">
          <p className="text-gray-400 text-lg">
            No jobs found matching your criteria. Try adjusting your search preferences.
          </p>
        </div>
      )}
    </div>
  );
}
