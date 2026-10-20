import React, { useState, useEffect } from 'react';
import { X, Users, Trash2, Building2, MapPin, Calendar, Clock, CheckCircle2, XCircle } from 'lucide-react';
import { apiRequest } from '../utils/api';

export default function EmployerJobsModal({ isOpen, onClose, onRefreshJobs }) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loadingApplicants, setLoadingApplicants] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      fetchEmployerJobs();
    }
  }, [isOpen]);

  const fetchEmployerJobs = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await apiRequest('/jobs/my/posted');
      setJobs(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleViewApplicants = async (job) => {
    setSelectedJob(job);
    setLoadingApplicants(true);
    try {
      const data = await apiRequest(`/applications/job/${job._id}`);
      setApplicants(data);
    } catch (err) {
      alert(err.message || 'Failed to fetch applicants');
    } finally {
      setLoadingApplicants(false);
    }
  };

  const handleUpdateStatus = async (appId, newStatus) => {
    try {
      await apiRequest(`/applications/${appId}/status`, 'PATCH', { status: newStatus });
      setApplicants((prev) =>
        prev.map((app) => (app._id === appId ? { ...app, status: newStatus } : app))
      );
    } catch (err) {
      alert(err.message || 'Failed to update status');
    }
  };

  const handleDeleteJob = async (jobId) => {
    if (!window.confirm('Are you sure you want to delete this job posting?')) return;
    try {
      await apiRequest(`/jobs/${jobId}`, 'DELETE');
      setJobs((prev) => prev.filter((j) => j._id !== jobId));
      if (selectedJob && selectedJob._id === jobId) {
        setSelectedJob(null);
      }
      onRefreshJobs();
    } catch (err) {
      alert(err.message || 'Failed to delete job');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[85vh] p-6 sm:p-8 shadow-2xl border border-slate-100 relative flex flex-col">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-2xl font-bold text-slate-800 mb-1 tracking-tight">
          Manage Posted Jobs & Applicants
        </h2>
        <p className="text-sm text-slate-500 mb-6">
          Review candidates and manage your recruitment pipeline
        </p>

        {selectedJob ? (
          <div className="flex flex-col flex-1 overflow-hidden">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
              <div>
                <button
                  onClick={() => setSelectedJob(null)}
                  className="text-xs font-semibold text-indigo-600 hover:underline mb-1"
                >
                  ← Back to All Posted Jobs
                </button>
                <h3 className="text-lg font-bold text-slate-800">
                  Applicants for {selectedJob.title}
                </h3>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 font-semibold border border-indigo-100">
                {applicants.length} Total Applicants
              </span>
            </div>

            {loadingApplicants ? (
              <div className="py-12 text-center text-slate-400">Loading applicants...</div>
            ) : applicants.length === 0 ? (
              <div className="py-12 text-center text-slate-400">
                No applicants have applied to this position yet.
              </div>
            ) : (
              <div className="overflow-y-auto space-y-3 pr-1 flex-1">
                {applicants.map((app) => (
                  <div
                    key={app._id}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-800">{app.name}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-slate-200 text-slate-700">
                          {app.status}
                        </span>
                      </div>
                      <div className="text-xs text-slate-600 mt-1 space-y-0.5">
                        <p>📧 {app.email} &bull; 📞 {app.phone}</p>
                        {app.coverLetter && (
                          <p className="italic text-slate-500 mt-1">"{app.coverLetter}"</p>
                        )}
                        <p className="text-slate-400">Applied: {new Date(app.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleUpdateStatus(app._id, 'Accepted')}
                        className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(app._id, 'Reviewed')}
                        className="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium"
                      >
                        Review
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(app._id, 'Rejected')}
                        className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-medium"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : loading ? (
          <div className="py-12 text-center text-slate-400">Loading your jobs...</div>
        ) : error ? (
          <div className="py-6 text-center text-rose-600">{error}</div>
        ) : jobs.length === 0 ? (
          <div className="py-12 text-center text-slate-400">
            You haven't posted any jobs yet. Click "Post a Job" in the header to get started!
          </div>
        ) : (
          <div className="overflow-y-auto space-y-3.5 pr-1 flex-1">
            {jobs.map((job) => (
              <div
                key={job._id}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-slate-50 flex items-center justify-between gap-4"
              >
                <div>
                  <h3 className="font-bold text-slate-800 text-base">{job.title}</h3>
                  <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                    <span>🏢 {job.company}</span>
                    <span>📍 {job.location}</span>
                    <span>💰 {job.salary}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleViewApplicants(job)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold border border-indigo-200 transition"
                  >
                    <Users className="w-3.5 h-3.5" />
                    <span>{job.applicantCount || 0} Applicants</span>
                  </button>
                  <button
                    onClick={() => handleDeleteJob(job._id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                    title="Delete Job"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
