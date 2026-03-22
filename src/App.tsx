import { useState } from 'react';
import { Hero } from './components/Hero';
import { SearchForm } from './components/SearchForm';
import { ResultsDashboard } from './components/ResultsDashboard';
import { UserPreferences, JobWithScore } from './types';
import { fetchAllJobs } from './services/jobService';

function App() {
  const [jobs, setJobs] = useState<JobWithScore[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = async (preferences: UserPreferences) => {
    setIsLoading(true);
    try {
      const results = await fetchAllJobs(preferences);
      setJobs(results);
      setShowResults(true);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    setShowResults(false);
    setJobs([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="container mx-auto px-4 py-12">
        {!showResults ? (
          <>
            <Hero />
            <SearchForm onSearch={handleSearch} isLoading={isLoading} />
          </>
        ) : (
          <ResultsDashboard jobs={jobs} onBack={handleBack} />
        )}
      </div>
    </div>
  );
}

export default App;
