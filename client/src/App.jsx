import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import JobCard from './components/JobCard';
import LoginModal from './components/LoginModal';
import RegisterModal from './components/RegisterModal';
import PostJobModal from './components/PostJobModal';
import ApplyModal from './components/ApplyModal';
import MyApplicationsModal from './components/MyApplicationsModal';
import EmployerJobsModal from './components/EmployerJobsModal';
import { apiRequest } from './utils/api';
import { useAuth } from './context/AuthContext';
import { ClipboardList, Sparkles } from 'lucide-react';

export default function App() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedType, setSelectedType] = useState('All');

  // Modals state
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isPostJobOpen, setIsPostJobOpen] = useState(false);
  const [isApplyOpen, setIsApplyOpen] = useState(false);
  const [isMyApplicationsOpen, setIsMyApplicationsOpen] = useState(false);
  const [isEmployerJobsOpen, setIsEmployerJobsOpen] = useState(false);

  const [selectedJobToApply, setSelectedJobToApply] = useState(null);

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (searchTerm) params.append('search', searchTerm);
      if (selectedLocation !== 'All') params.append('location', selectedLocation);
      if (selectedType !== 'All') params.append('jobType', selectedType);

      const queryStr = params.toString() ? `?${params.toString()}` : '';
      const data = await apiRequest(`/jobs${queryStr}`);
      setJobs(data);
    } catch (err) {
      setError(err.message || 'Failed to load jobs');
    } finally {
      setLoading(false);
    }
  }, [searchTerm, selectedLocation, selectedType]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchJobs();
    }, 250);
    return () => clearTimeout(timer);
  }, [fetchJobs]);

  const handleApplyClick = (job) => {
    setSelectedJobToApply(job);
    setIsApplyOpen(true);
  };

  const handleApplicationSubmitted = (jobId) => {
    setJobs((prevJobs) =>
      prevJobs.map((j) => (j._id === jobId ? { ...j, hasApplied: true } : j))
    );
  };

  const handleDeleteJob = async (jobId) => {
    if (!window.confirm('Are you sure you want to delete this job?')) return;
    try {
      await apiRequest(`/jobs/${jobId}`, 'DELETE');
      setJobs((prev) => prev.filter((j) => j._id !== jobId));
    } catch (err) {
      alert(err.message || 'Failed to delete job');
    }
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedLocation('All');
    setSelectedType('All');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#3b3a6e] via-[#4338ca] to-[#312e81] text-slate-100 flex flex-col font-sans">
      <Navbar
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenRegister={() => setIsRegisterOpen(true)}
        onOpenPostJob={() => setIsPostJobOpen(true)}
        onOpenMyApplications={() => setIsMyApplicationsOpen(true)}
        onOpenEmployerJobs={() => setIsEmployerJobsOpen(true)}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <Hero
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedLocation={selectedLocation}
          setSelectedLocation={setSelectedLocation}
          selectedType={selectedType}
          setSelectedType={setSelectedType}
          onReset={handleResetFilters}
        />

        {/* Section Heading matching PDF */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-white shadow-lg">
            <ClipboardList className="w-5 h-5 text-indigo-300" />
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              Available Jobs ({jobs.length})
            </h2>
          </div>
        </div>

        {/* Jobs Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-pulse">
            {[1, 2].map((i) => (
              <div key={i} className="h-64 bg-white/10 rounded-2xl border border-white/10"></div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-12 bg-white/5 rounded-2xl border border-white/10 p-8">
            <p className="text-rose-300 font-semibold mb-2">Error loading jobs</p>
            <p className="text-sm text-slate-300 mb-4">{error}</p>
            <button
              onClick={fetchJobs}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition"
            >
              Retry
            </button>
          </div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-16 bg-white/5 rounded-3xl border border-white/10 p-8 backdrop-blur-md max-w-lg mx-auto">
            <Sparkles className="w-12 h-12 text-indigo-300 mx-auto mb-3 opacity-70" />
            <h3 className="text-lg font-bold text-white mb-1">No Jobs Found</h3>
            <p className="text-sm text-indigo-200 mb-6">
              No positions matched your criteria. Try adjusting your search or filters.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-4 py-2 rounded-xl bg-white/20 hover:bg-white/30 text-white text-sm font-semibold transition"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {jobs.map((job) => (
              <JobCard
                key={job._id}
                job={job}
                onApply={handleApplyClick}
                onDelete={handleDeleteJob}
              />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-indigo-950/60 bg-slate-950/40 py-6 text-center text-xs text-indigo-200/60">
        <p>&copy; {new Date().getFullYear()} JobPortal &bull; Full Stack MERN Application</p>
      </footer>

      {/* Modals */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onSwitchToRegister={() => setIsRegisterOpen(true)}
      />

      <RegisterModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        onSwitchToLogin={() => setIsLoginOpen(true)}
      />

      <PostJobModal
        isOpen={isPostJobOpen}
        onClose={() => setIsPostJobOpen(false)}
        onJobCreated={fetchJobs}
      />

      <ApplyModal
        isOpen={isApplyOpen}
        onClose={() => setIsApplyOpen(false)}
        job={selectedJobToApply}
        onApplicationSubmitted={handleApplicationSubmitted}
        onOpenLogin={() => setIsLoginOpen(true)}
      />

      <MyApplicationsModal
        isOpen={isMyApplicationsOpen}
        onClose={() => setIsMyApplicationsOpen(false)}
      />

      <EmployerJobsModal
        isOpen={isEmployerJobsOpen}
        onClose={() => setIsEmployerJobsOpen(false)}
        onRefreshJobs={fetchJobs}
      />
    </div>
  );
}
