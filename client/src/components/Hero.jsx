import React from 'react';
import { Search, MapPin, Briefcase } from 'lucide-react';

export default function Hero({ searchTerm, setSearchTerm, selectedLocation, setSelectedLocation, selectedType, setSelectedType, onReset }) {
  return (
    <section className="relative overflow-hidden pt-12 pb-16 text-center">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-600/20 blur-[130px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-4 drop-shadow-sm">
          Find Your Dream Job Today
        </h1>
        <p className="text-lg sm:text-xl text-indigo-200/90 font-normal max-w-2xl mx-auto mb-10">
          Thousands of jobs waiting for you
        </p>

        {/* Search & Filter Bar */}
        <div className="bg-slate-900/90 backdrop-blur-xl border border-indigo-500/20 rounded-2xl p-3 shadow-2xl shadow-indigo-950/50 flex flex-col md:flex-row items-center gap-3">
          {/* Keyword Search */}
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by job title, skill, or company..."
              className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700/80 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm transition"
            />
          </div>

          {/* Location Select */}
          <div className="relative w-full md:w-44">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-400" />
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700/80 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm appearance-none cursor-pointer"
            >
              <option value="All">All Locations</option>
              <option value="Remote">Remote</option>
              <option value="Onsite">Onsite</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Mumbai">Mumbai</option>
            </select>
          </div>

          {/* Type Select */}
          <div className="relative w-full md:w-44">
            <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-400" />
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700/80 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm appearance-none cursor-pointer"
            >
              <option value="All">All Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
            </select>
          </div>

          {(searchTerm || selectedLocation !== 'All' || selectedType !== 'All') && (
            <button
              onClick={onReset}
              className="px-4 py-2.5 text-xs font-semibold text-indigo-300 hover:text-white transition cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
