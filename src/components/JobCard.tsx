import { ExternalLink, MapPin, DollarSign, Home } from 'lucide-react';
import { JobWithScore } from '../types';

interface JobCardProps {
  job: JobWithScore;
}

export function JobCard({ job }: JobCardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-400 bg-green-400/10 border-green-400/20';
    if (score >= 60) return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
    if (score >= 40) return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
    return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
  };

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 hover:border-blue-500/50 transition-all hover:shadow-lg hover:shadow-blue-500/10">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-white mb-2">{job.title}</h3>
          <p className="text-gray-400 font-medium">{job.company}</p>
        </div>

        <div className={`px-4 py-2 rounded-lg border ${getScoreColor(job.matchScore)}`}>
          <div className="text-2xl font-bold">{job.matchScore}</div>
          <div className="text-xs">Match</div>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        {job.salary && (
          <div className="flex items-center gap-2 text-gray-300">
            <DollarSign className="w-4 h-4 text-green-400" />
            <span className="text-sm">{job.salary}</span>
          </div>
        )}

        {job.location && (
          <div className="flex items-center gap-2 text-gray-300">
            <MapPin className="w-4 h-4 text-blue-400" />
            <span className="text-sm">{job.location}</span>
          </div>
        )}

        <div className="flex items-center gap-2 text-gray-300">
          <Home className="w-4 h-4 text-purple-400" />
          <span className="text-sm">{job.remote ? 'Remote' : 'On-site'}</span>
        </div>
      </div>

      {job.tags && job.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {job.tags.slice(0, 5).map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-gray-900 text-gray-300 text-xs rounded-full border border-gray-700"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <a
        href={job.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium"
      >
        Apply Now
        <ExternalLink className="w-4 h-4" />
      </a>
    </div>
  );
}
