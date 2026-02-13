// import React, { useState, useEffect } from "react";
// import { Routes, Route } from "react-router-dom";
// import Sidebar from "./components/Sidebar";
// import Navbar from "./components/Navbar";

// import Dashboard from "./pages/Dashboard";
// import CandidateForm from "./pages/CandidateForm";
// import AIAgentConsole from "./pages/AIAgentConsole";
// import CandidateDetail from "./pages/CandidateDetails";

// export default function App() {
//   const [collapsed, setCollapsed] = useState(false);
//   const [darkMode, setDarkMode] = useState(false);

//    useEffect(() => {
//     if (darkMode) {
//       document.documentElement.classList.add("dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//     }
//   }, [darkMode]);


//   return (
//     <>
//       <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
//       <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

//       <div className={collapsed ? "ml-20 mt-20 p-6" : "ml-64 mt-20 p-6"}>
//         <Routes>
//           <Route path="/" element={<Dashboard />} />
//           <Route path="/upload" element={<CandidateForm />} />
//           <Route path="/agent" element={<AIAgentConsole />} />
//           <Route path="/candidate/:id" element={<CandidateDetail />} /> {/* NEW */}
//         </Routes>
//       </div>
//     </>
//   );
// }


import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import CandidateForm from "./pages/CandidateForm";
import AIAgentConsole from "./pages/AIAgentConsole";
import CandidateDetail from "./pages/CandidateDetails";

export default function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">

      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <div className="flex-1 flex flex-col">

        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          setMobileOpen={setMobileOpen}
        />

        <main className="flex-1 overflow-y-auto p-6 mt-16">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/upload" element={<CandidateForm />} />
            <Route path="/agent" element={<AIAgentConsole />} />
            <Route path="/candidate/:id" element={<CandidateDetail />} />
          </Routes>
        </main>

      </div>
    </div>
  );
}
