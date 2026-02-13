

// import React from "react";

// export default function CandidateCard({ c }) {
//   return (
//     <div className="p-5 bg-white dark:bg-gray-700 rounded-xl shadow-md border hover:shadow-xl transition flex flex-col">
//       <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 truncate">{c.name}</h2>
//       <p className="text-gray-500 dark:text-gray-300 truncate">{c.email}</p>

//       <div className="mt-3 flex flex-wrap gap-2">
//         {c.skills?.map((s, i) => (
//           <span
//             key={i}
//             className="px-3 py-1 bg-indigo-50 dark:bg-indigo-800 text-indigo-600 dark:text-indigo-200 rounded-full text-sm"
//           >
//             {s}
//           </span>
//         ))}
//       </div>

//       <p className="mt-4 font-semibold">
//         Status:{" "}
//         <span
//           className={
//             c.status === "shortlisted"
//               ? "text-green-600"
//               : c.status === "rejected"
//               ? "text-red-600"
//               : "text-yellow-600"
//           }
//         >
//           {c.status || "pending"}
//         </span>
//       </p>
//     </div>
//   );
// }

import React from "react";

export default function CandidateCard({ c }) {
  return (
    <div className="p-5 bg-white dark:bg-gray-700 rounded-xl shadow-md border hover:shadow-xl transition flex flex-col">
      <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 truncate">{c.name}</h2>
      <p className="text-gray-500 dark:text-gray-300 truncate">{c.email}</p>

      <div className="mt-3 flex flex-wrap gap-2">
        {c.skills?.map((s, i) => (
          <span
            key={i}
            className="px-3 py-1 bg-indigo-50 dark:bg-indigo-800 text-indigo-600 dark:text-indigo-200 rounded-full text-sm"
          >
            {s}
          </span>
        ))}
      </div>

      <p className="mt-4 font-semibold">
        Status:{" "}
        <span
          className={
            c.status === "shortlisted"
              ? "text-green-600 dark:text-green-300"
              : c.status === "rejected"
              ? "text-red-600 dark:text-red-300"
              : "text-yellow-600 dark:text-yellow-300"
          }
        >
          {c.status || "pending"}
        </span>
      </p>
    </div>
  );
}
