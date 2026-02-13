// import React, { useState } from "react";
// import { uploadCandidate } from "../services/api";
// import { toast, ToastContainer } from "react-toastify";
// import 'react-toastify/dist/ReactToastify.css';

// export default function CandidateForm() {
//   const [formData, setFormData] = useState({ name: "", email: "", cv: null });
//   const [progress, setProgress] = useState(0);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const fd = new FormData();
//     fd.append("name", formData.name);
//     fd.append("email", formData.email);
//     fd.append("resume", formData.cv);

//     try {
//       await uploadCandidate(fd, (e) => setProgress(Math.round((e.loaded / e.total) * 100)));
//       toast.success("Candidate uploaded successfully!");
//       setFormData({ name: "", email: "", cv: null });
//       setProgress(0);
//     } catch (err) {
//       toast.error("Upload failed!");
//     }
//   };

//   return (
//     <main className="md:ml-64 mt-24 px-6 sm:px-10 dark:bg-gray-900 min-h-screen">
//       <ToastContainer />
//       <div className="bg-white dark:bg-gray-700 p-8 rounded-xl shadow-md border max-w-xl mx-auto">
//         <h1 className="text-3xl font-bold mb-6 text-indigo-600 dark:text-indigo-200 text-center">
//           Upload Candidate
//         </h1>

//         <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
//           <input
//             type="text"
//             placeholder="Full Name"
//             className="border p-3 rounded-lg w-full dark:bg-gray-800 dark:text-gray-100"
//             value={formData.name}
//             onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//           />
//           <input
//             type="email"
//             placeholder="Email"
//             className="border p-3 rounded-lg w-full dark:bg-gray-800 dark:text-gray-100"
//             value={formData.email}
//             onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//           />
//           <input
//             type="file"
//             className="border p-3 rounded-lg w-full dark:bg-gray-800 dark:text-gray-100"
//             onChange={(e) => setFormData({ ...formData, cv: e.target.files[0] })}
//           />

//           {progress > 0 && (
//             <div className="w-full bg-gray-200 rounded-full h-3">
//               <div className="bg-indigo-600 h-3 rounded-full" style={{ width: `${progress}%` }}></div>
//             </div>
//           )}

//           <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg text-lg hover:bg-indigo-700 transition w-full">
//             Upload Candidate
//           </button>
//         </form>
//       </div>
//     </main>
//   );
// }




import React, { useState } from "react";
import { uploadCandidate } from "../services/api";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function CandidateForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    cv: null,
  });
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.cv) {
      toast.error("All fields are required");
      return;
    }

    const fd = new FormData();
    fd.append("name", formData.name);
    fd.append("email", formData.email);
    fd.append("resume", formData.cv);

    try {
      setLoading(true);
      await uploadCandidate(fd, (e) =>
        setProgress(Math.round((e.loaded * 100) / e.total))
      );
      toast.success("Candidate uploaded successfully!");
      setFormData({ name: "", email: "", cv: null });
      setProgress(0);
    } catch {
      toast.error("Upload failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="md:ml-64 mt-20 px-4 sm:px-8 dark:bg-gray-900 min-h-screen">
      <ToastContainer />
      <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-xl shadow-md max-w-xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-indigo-600 text-center">
          Upload Candidate
        </h1>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full Name"
            className="border p-3 rounded-lg dark:bg-gray-700 dark:text-white"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
          />

          <input
            type="email"
            placeholder="Email"
            className="border p-3 rounded-lg dark:bg-gray-700 dark:text-white"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />

          <input
            type="file"
            accept=".pdf,.doc,.docx"
            className="border p-3 rounded-lg dark:bg-gray-700 dark:text-white"
            onChange={(e) =>
              setFormData({ ...formData, cv: e.target.files[0] })
            }
          />

          {progress > 0 && (
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-indigo-600 h-3 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}

          <button
            disabled={loading}
            className="bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition disabled:opacity-50"
          >
            {loading ? "Uploading..." : "Upload Candidate"}
          </button>
        </form>
      </div>
    </main>
  );
}
