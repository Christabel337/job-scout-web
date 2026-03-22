import { Search, Briefcase, Target } from 'lucide-react';

export function Hero() {
  return (
    <div className="text-center mb-16">
      <div className="flex justify-center mb-6">
        <div className="bg-blue-600 p-4 rounded-2xl">
          <Search className="w-12 h-12 text-white" />
        </div>
      </div>

      <h1 className="text-5xl font-bold text-white mb-4">
        Job Scout
      </h1>

      <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
        Your intelligent job search assistant. Find the perfect remote opportunities
        that match your skills and preferences across multiple job boards.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
          <Briefcase className="w-8 h-8 text-blue-400 mb-3 mx-auto" />
          <h3 className="text-white font-semibold mb-2">Multi-Source Search</h3>
          <p className="text-gray-400 text-sm">
            Search across top job boards simultaneously
          </p>
        </div>

        <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
          <Target className="w-8 h-8 text-blue-400 mb-3 mx-auto" />
          <h3 className="text-white font-semibold mb-2">Smart Matching</h3>
          <p className="text-gray-400 text-sm">
            AI-powered scoring based on your skills
          </p>
        </div>

        <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
          <Search className="w-8 h-8 text-blue-400 mb-3 mx-auto" />
          <h3 className="text-white font-semibold mb-2">Real-Time Results</h3>
          <p className="text-gray-400 text-sm">
            Live job listings updated daily
          </p>
        </div>
      </div>
    </div>
  );
}
