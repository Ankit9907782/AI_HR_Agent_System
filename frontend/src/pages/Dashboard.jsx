import React, { useEffect, useState } from "react";
import { listCandidates } from "../services/api";
import CandidateCard from "../components/CandidateCard";

export default function Dashboard() {
  const [candidates, setCandidates] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    listCandidates().then((res) => setCandidates(res.data.candidates || []));
  }, []);

  return (
    // <main className="md:ml-64 mt-24 px-6 sm:px-10 dark:bg-gray-900 min-h-screen">
    <div>

      <h1 className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-6">Candidates</h1>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {[
          { label: "Total Candidates", count: candidates.length, bg: "bg-indigo-100 dark:bg-indigo-900", text: "text-indigo-700 dark:text-indigo-200" },
          { label: "Scheduled", count: candidates.filter(c => c.status==="scheduled").length, bg: "bg-green-100 dark:bg-green-900", text: "text-green-700 dark:text-green-200" },
          { label: "Pending", count: candidates.filter(c => !c.status || c.status==="pending").length, bg: "bg-yellow-100 dark:bg-yellow-900", text: "text-yellow-700 dark:text-yellow-200" },
          { label: "Rejected", count: candidates.filter(c => c.status==="rejected").length, bg: "bg-red-100 dark:bg-red-900", text: "text-red-700 dark:text-red-200" },
        ].map((s,i)=>(
          <div key={i} className={`${s.bg} p-5 rounded-xl shadow flex flex-col`}>
            <span className="text-gray-600 dark:text-gray-200">{s.label}</span>
            <span className={`text-2xl font-bold ${s.text}`}>{s.count}</span>
          </div>
        ))}
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search candidates..."
        className="border p-2 rounded mb-4 w-full dark:bg-gray-800 dark:text-gray-100"
        onChange={(e) => setSearch(e.target.value.toLowerCase())}
      />

      {/* Candidate Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {candidates
          .filter(c => c.name.toLowerCase().includes(search))
          .map(c => (
            <a key={c._id} href={`/candidate/${c._id}`}>
              <CandidateCard c={c} />
            </a>
          ))}
      </div>
    </div>
  );
}
