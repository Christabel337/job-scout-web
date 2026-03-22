import { useState } from 'react';
import { Rocket, Loader2 } from 'lucide-react';
import { UserPreferences } from '../types';

interface SearchFormProps {
  onSearch: (preferences: UserPreferences) => void;
  isLoading: boolean;
}

export function SearchForm({ onSearch, isLoading }: SearchFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    skills: '',
    jobTitles: '',
    experienceYears: '',
    location: '',
    salaryExpectation: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const preferences: UserPreferences = {
      name: formData.name,
      skills: formData.skills.split(',').map(s => s.trim()).filter(Boolean),
      jobTitles: formData.jobTitles.split(',').map(t => t.trim()).filter(Boolean),
      experienceYears: parseInt(formData.experienceYears) || 0,
      location: formData.location,
      salaryExpectation: parseInt(formData.salaryExpectation) || 0,
    };

    onSearch(preferences);
  };

  return (
    <div className="bg-gray-800 rounded-2xl p-8 shadow-2xl border border-gray-700 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-white mb-6">Find Your Perfect Job</h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Your Name
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="John Doe"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Skills (comma-separated)
          </label>
          <input
            type="text"
            required
            value={formData.skills}
            onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="React, TypeScript, Node.js, Python"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Job Titles (comma-separated)
          </label>
          <input
            type="text"
            required
            value={formData.jobTitles}
            onChange={(e) => setFormData({ ...formData, jobTitles: e.target.value })}
            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Frontend Developer, Full Stack Engineer"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Years of Experience
            </label>
            <input
              type="number"
              required
              min="0"
              value={formData.experienceYears}
              onChange={(e) => setFormData({ ...formData, experienceYears: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Location Preference
            </label>
            <input
              type="text"
              required
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Remote, USA"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Salary Expectation (USD/year)
          </label>
          <input
            type="number"
            required
            min="0"
            value={formData.salaryExpectation}
            onChange={(e) => setFormData({ ...formData, salaryExpectation: e.target.value })}
            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="80000"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Searching Jobs...
            </>
          ) : (
            <>
              <Rocket className="w-5 h-5" />
              Run Job Scout
            </>
          )}
        </button>
      </form>
    </div>
  );
}
