import React from 'react';
import { Building2, MapPin, DollarSign, Send, CheckCircle2, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function JobCard({ job, onApply, onDelete }) {
  const { user } = useAuth();
  const isPoster = user && job.postedBy && (user.id === job.postedBy || user.id === job.postedBy._id);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-xl border border-slate-100 flex flex-col justify-between hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
      <div>
        {/* Header: Title and Job Type */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="text-xl font-bold text-slate-800 tracking-tight">
            {job.title}
          </h3>
          <span className="px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0">
            {job.jobType || 'FULL-TIME'}
          </span>
        </div>

        {/* Company, Location, Salary */}
        <div className="space-y-1.5 mb-4 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="font-medium text-slate-700">{job.company}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
            <span>{job.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="font-semibold text-slate-800">{job.salary}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-slate-500 line-clamp-3 mb-4">
          {job.description || 'No description available'}
        </p>

        {/* Requirements Pills */}
        {job.requirements && job.requirements.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {job.requirements.map((req, index) => (
              <span
                key={index}
                className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200"
              >
                {req}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Action Button */}
      <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
        {job.hasApplied ? (
          <button
            disabled
            className="w-full py-2.5 px-4 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold text-sm flex items-center justify-center gap-2 cursor-default"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Applied</span>
          </button>
        ) : (
          <button
            onClick={() => onApply(job)}
            className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-md shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Send className="w-4 h-4" />
            <span>Apply Now</span>
          </button>
        )}

        {isPoster && onDelete && (
          <button
            onClick={() => onDelete(job._id)}
            title="Delete this job posting"
            className="p-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 transition"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
