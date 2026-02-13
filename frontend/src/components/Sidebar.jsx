// import React from "react";
// import { NavLink } from "react-router-dom";
// import { AiOutlineDashboard, AiOutlineUpload, AiOutlineRobot } from "react-icons/ai";

// export default function Sidebar({ collapsed, setCollapsed }) {
//   const links = [
//     { name: "Dashboard", path: "/", icon: <AiOutlineDashboard size={20}/> },
//     { name: "Upload Candidate", path: "/upload", icon: <AiOutlineUpload size={20}/> },
//     { name: "AI Agent", path: "/agent", icon: <AiOutlineRobot size={20}/> },
//   ];

//   return (
//     <aside className={`fixed top-0 left-0 h-screen bg-white border-r shadow-lg transition-all z-40
//         ${collapsed ? "w-20" : "w-64"}`}>
//       <div className="flex items-center justify-between px-6 py-6">
//         {!collapsed && <span className="text-2xl font-bold text-indigo-600">AI HR Agent</span>}
//         <button
//           className="text-gray-500 hover:text-indigo-600"
//           onClick={() => setCollapsed(!collapsed)}
//         >
//           {collapsed ? "➡" : "⬅"}
//         </button>
//       </div>
//       <nav className="flex flex-col px-2">
//         {links.map((link) => (
//           <NavLink
//             key={link.name}
//             to={link.path}
//             className={({ isActive }) =>
//               `flex items-center gap-3 py-3 px-3 rounded-lg mb-2 text-gray-700 hover:bg-indigo-100 ${
//                 isActive ? "bg-indigo-100 font-semibold text-indigo-600" : ""
//               }`
//             }
//           >
//             {link.icon}
//             {!collapsed && link.name}
//           </NavLink>
//         ))}
//       </nav>
//     </aside>
//   );
// }



// import React from "react";
// import { NavLink } from "react-router-dom";
// import { AiOutlineDashboard, AiOutlineUpload, AiOutlineRobot } from "react-icons/ai";

// export default function Sidebar({ collapsed, setCollapsed }) {
//   const links = [
//     { name: "Dashboard", path: "/", icon: <AiOutlineDashboard size={20} /> },
//     { name: "Upload Candidate", path: "/upload", icon: <AiOutlineUpload size={20} /> },
//     { name: "AI Agent", path: "/agent", icon: <AiOutlineRobot size={20} /> },
//   ];

//   return (
//     <aside className={`fixed top-0 left-0 h-screen bg-white dark:bg-gray-800 border-r shadow-lg transition-all z-40
//       ${collapsed ? "w-20" : "w-64"}`}>
//       <div className="flex items-center justify-between px-6 py-6">
//         {!collapsed && <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">AI HR Agent</span>}
//         <button
//           className="text-gray-500 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400"
//           onClick={() => setCollapsed(!collapsed)}
//         >
//           {collapsed ? "➡" : "⬅"}
//         </button>
//       </div>
//       <nav className="flex flex-col px-2">
//         {links.map((link) => (
//           <NavLink
//             key={link.name}
//             to={link.path}
//             className={({ isActive }) =>
//               `flex items-center gap-3 py-3 px-3 rounded-lg mb-2 text-gray-700 dark:text-gray-200 hover:bg-indigo-100 dark:hover:bg-indigo-900 ${
//                 isActive ? "bg-indigo-100 dark:bg-indigo-900 font-semibold text-indigo-600 dark:text-indigo-200" : ""
//               }`
//             }
//           >
//             {link.icon}
//             {!collapsed && link.name}
//           </NavLink>
//         ))}
//       </nav>
//     </aside>
//   );
// }




import React from "react";
import { NavLink } from "react-router-dom";
import {
  AiOutlineDashboard,
  AiOutlineUpload,
  AiOutlineRobot,
} from "react-icons/ai";

export default function Sidebar({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
}) {
  const links = [
    { name: "Dashboard", path: "/", icon: <AiOutlineDashboard size={20} /> },
    { name: "Upload", path: "/upload", icon: <AiOutlineUpload size={20} /> },
    { name: "AI Agent", path: "/agent", icon: <AiOutlineRobot size={20} /> },
  ];

  return (
    <>
      {/* Overlay (Mobile Only) */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`
          fixed md:relative z-40 h-screen bg-white dark:bg-gray-800 border-r shadow-lg
          transition-all duration-300 ease-in-out
          ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
          ${collapsed ? "md:w-20" : "md:w-64"}
          w-64
        `}
      >
        <div className="flex items-center justify-between px-6 py-6">
          {!collapsed && (
            <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
              AI HR
            </span>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden md:block text-gray-500 dark:text-gray-300"
          >
            {collapsed ? "➡" : "⬅"}
          </button>
        </div>

        <nav className="flex flex-col px-2">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 py-3 px-3 rounded-lg mb-2
                 text-gray-700 dark:text-gray-200
                 hover:bg-indigo-100 dark:hover:bg-indigo-900
                 ${
                   isActive
                     ? "bg-indigo-100 dark:bg-indigo-900 font-semibold text-indigo-600"
                     : ""
                 }`
              }
            >
              {link.icon}
              {!collapsed && link.name}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
