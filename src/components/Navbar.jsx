// components/Navbar.jsx

import { Link, useNavigate } from "react-router-dom";
import {
  LogOut,
  Mic,
  Sun,
  Moon,
  LayoutDashboard,
  UserPlus,
  LogIn,
  Menu,
  X
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/authSlice";
import { useContext, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { dark, toggleTheme } = useContext(ThemeContext);
  const user = useSelector((state) => state.auth.user);

  const [open, setOpen] = useState(false);

  return (
    <nav
      className={`sticky top-0 z-50 backdrop-blur border-b
      ${dark ? "bg-gray-900/80 border-gray-700 text-white" : "bg-white/80 border-gray-200 text-gray-900"}
    `}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link to="/dashboard" className="flex items-center gap-2 font-bold text-lg md:text-xl">
          <Mic className="text-blue-500" />
          <span>AI Assistant</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-3">

          <NavItem to="/" icon={<LogIn size={16} />} label="Login" />
          <NavItem to="/register" icon={<UserPlus size={16} />} label="Register" />
          <NavItem to="/dashboard" icon={<LayoutDashboard size={16} />} label="Dashboard" />
          <NavItem to="/chat" icon={<Mic size={16} />} label="Chat" />

          {user?.role === "admin" && (
            <NavItem to="/admin" icon={<LayoutDashboard size={16} />} label="Admin" />
          )}

          {/* Theme */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Logout */}
          <button
            onClick={() => {
              dispatch(logout());
              navigate("/");
            }}
            className="p-2 rounded-full text-red-500 hover:bg-red-500 hover:text-white"
          >
            <LogOut size={18} />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-2">

          <NavItem to="/" icon={<LogIn size={16} />} label="Login" />
          <NavItem to="/register" icon={<UserPlus size={16} />} label="Register" />
          <NavItem to="/dashboard" icon={<LayoutDashboard size={16} />} label="Dashboard" />
          <NavItem to="/chat" icon={<Mic size={16} />} label="Chat" />

          {user?.role === "admin" && (
            <NavItem to="/admin" icon={<LayoutDashboard size={16} />} label="Admin" />
          )}

          {/* Theme */}
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
            Theme
          </button>

          {/* Logout */}
          <button
            onClick={() => {
              dispatch(logout());
              navigate("/");
            }}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-red-500 hover:bg-red-500 hover:text-white"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

/* Reusable Nav Item */
const NavItem = ({ to, icon, label }) => (
  <Link
    to={to}
    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium
               hover:bg-blue-500 hover:text-white transition"
  >
    {icon}
    <span>{label}</span>
  </Link>
);

export default Navbar;

// // components/Navbar.jsx

// import { Link, useNavigate } from "react-router-dom";
// import { LogOut, Mic, Sun, Moon, LayoutDashboard, UserPlus, LogIn } from "lucide-react";
// import { useDispatch } from "react-redux";
// import { useSelector } from "react-redux";
// import { logout } from "../redux/authSlice";
// import { useContext } from "react";
// import { ThemeContext } from "../context/ThemeContext";

// const Navbar = () => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { dark, toggleTheme } = useContext(ThemeContext);
//   const user = useSelector((state) => state.auth.user);

//   return (
//     <nav
//       className={`sticky top-0 z-50 backdrop-blur border-b
//         ${dark ? "bg-gray-900/80 border-gray-700 text-white" : "bg-white/80 border-gray-200 text-gray-900"}
//       `}
//     >
//       <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

//         {/* Logo */}
//         <Link to="/dashboard" className="flex items-center gap-2 font-bold text-xl tracking-wide">
//           <Mic className="text-blue-500" />
//           <span>AI Assistant</span>
//         </Link>

//         {/* Links */}
//         <div className="flex items-center gap-3">

//           <NavItem to="/" icon={<LogIn size={16} />} label="Login" />
//           <NavItem to="/register" icon={<UserPlus size={16} />} label="Register" />
//           <NavItem to="/dashboard" icon={<LayoutDashboard size={16} />} label="Dashboard" />
//           <NavItem to="/chat" icon={<Mic size={16} />} label="Chat" />
//           {/* ✅ ADMIN ONLY LINK */}
//           {user?.role === "admin" && (
//             <NavItem
//               to="/admin"
//               icon={<LayoutDashboard size={16} />}
//               label="Admin"
//             />
//           )}

//           {/* Theme toggle */}
//           <button
//             onClick={toggleTheme}
//             className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
//             title="Toggle theme"
//           >
//             {dark ? <Sun size={18} /> : <Moon size={18} />}
//           </button>

//           {/* Logout */}
//           <button
//             onClick={() => {
//               dispatch(logout());
//               navigate("/");
//             }}
//             className="p-2 rounded-full text-red-500 hover:bg-red-500 hover:text-white transition"
//             title="Logout"
//           >
//             <LogOut size={18} />
//           </button>
//         </div>
//       </div>
//     </nav>
//   );
// };

// /* Reusable Nav Item */
// const NavItem = ({ to, icon, label }) => (
//   <Link
//     to={to}
//     className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium
//                hover:bg-blue-500 hover:text-white transition"
//   >
//     {icon}
//     <span className="hidden md:inline">{label}</span>
//   </Link>
// );

// export default Navbar;

