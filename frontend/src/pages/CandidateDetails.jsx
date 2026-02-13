// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { getCandidate } from "../services/api";
// import { Bar } from "react-chartjs-2";
// import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";

// ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

// export default function CandidateDetail() {
//   const { id } = useParams();
//   const [candidate, setCandidate] = useState(null);

//   useEffect(() => {
//     getCandidate(id).then(res => setCandidate(res.data.candidate));
//   }, [id]);

//   if (!candidate) return <p className="mt-28 text-center dark:text-gray-100">Loading...</p>;

//   const chartData = {
//   labels: candidate.extractedSkills, // just the strings
//   datasets: [
//     {
//       label: "Skill Proficiency",
//       data: candidate.extractedSkills.map(() => 1), // all 1
//       backgroundColor: "rgba(99, 102, 241, 0.7)",
//       borderRadius: 5,
//     },
//   ],
// };


//   const chartOptions = {
//     responsive: true,
//     plugins: {
//       legend: { display: false },
//       title: { display: true, text: "Skills Overview", font: { size: 18 } },
//       tooltip: { enabled: true },
//     },
//     scales: {
//       y: { beginAtZero: true, ticks: { stepSize: 1 } },
//     },
//   };

//   return (
//     <main className="md:ml-64 mt-24 px-6 sm:px-10 dark:bg-gray-900 min-h-screen">
//       <h1 className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-6">{candidate.name}</h1>

//       <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-md flex flex-col gap-4">
//         <p><strong>Email:</strong> {candidate.email}</p>
//         <p><strong>Status:</strong> {candidate.status}</p>

//         <a href={candidate.resumePath || "#"} target="_blank" className="text-indigo-600 dark:text-indigo-200 hover:underline">
//           View Resume
//         </a>

//         <a href={candidate.zoomLink} target="_blank" className="text-green-600 dark:text-green-300 hover:underline">
//           Join Zoom Interview
//         </a>

//         {candidate.extractedSkills?.length > 0 && (
//           <div className="mt-6">
//             <Bar key={candidate._id} data={chartData} options={chartOptions} />
//           </div>
//         )}
//       </div>
//     </main>
//   );
// }



import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCandidate } from "../services/api";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function CandidateDetail() {
  const { id } = useParams();
  const [candidate, setCandidate] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCandidate(id)
      .then((res) => setCandidate(res.data.candidate))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading)
    return <p className="mt-28 text-center dark:text-gray-100">Loading...</p>;

  if (!candidate)
    return <p className="mt-28 text-center text-red-500">Candidate not found</p>;

  const chartData = {
    labels: candidate.extractedSkills || [],
    datasets: [
      {
        label: "Skills",
        data: (candidate.extractedSkills || []).map(() => 1),
        backgroundColor: "rgba(99, 102, 241, 0.7)",
        borderRadius: 6,
      },
    ],
  };

  return (
    <main className="md:ml-64 mt-20 px-4 sm:px-8 dark:bg-gray-900 min-h-screen">
      <h1 className="text-2xl sm:text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-6">
        {candidate.name}
      </h1>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md space-y-4">
        <p><strong>Email:</strong> {candidate.email}</p>
        <p><strong>Status:</strong> {candidate.status}</p>

        {candidate.resumePath && (
          <a
            href={candidate.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-600 hover:underline block"
          >
            View Resume
          </a>
        )}

        {candidate.zoomLink && (
          <a
            href={candidate.zoomLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-600 hover:underline block"
          >
            Join Zoom Interview
          </a>
        )}

        {candidate.extractedSkills?.length > 0 && (
          <div className="mt-6">
            <Bar data={chartData} />
          </div>
        )}
      </div>
    </main>
  );
}
