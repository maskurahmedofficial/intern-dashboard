"use client";
import { useEffect, useState } from "react";
import { FiSearch, FiChevronDown, FiMenu, FiSun, FiMoon } from "react-icons/fi";
import myImg from "../../../public/maskur.png";
import ProfileMenu from "./ProfileMenu";
import NotificationMenu from "./NotificationMenu";
import MessageMenu from "./MessageMenu";

export default function Header({ onToggleSidebar }) {
  const [theme, setTheme] = useState("light"); // default light with knob on the left

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  return (
    <nav className="relative w-full px-4 sm:px-6 py-3 flex items-center justify-between bg-[#f1f3f8] shadow-[6px_6px_14px_rgba(200,205,217,0.55),-6px_-6px_14px_rgba(255,255,255,0.95)] dark:bg-[#0f172a]">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
          className="flex items-center justify-center h-10 w-10 rounded-full bg-[#f1f3f8] shadow-[6px_6px_14px_rgba(200,205,217,0.55),-6px_-6px_14px_rgba(255,255,255,0.95)] cursor-pointer"
        >
          <FiMenu className="text-gray-700" size={18} />
        </button>

        <div className="flex items-center gap-4 sm:gap-6">
          {/* Search Bar */}
          <div className="relative w-48 sm:w-72">
            <input
              type="text"
              placeholder="Search"
              className="w-full rounded-xl bg-[#f1f3f8] pl-10 pr-4 py-2 text-sm outline-none border border-transparent shadow-[inset_6px_6px_14px_rgba(200,205,217,0.65),inset_-6px_-6px_14px_rgba(255,255,255,0.95)]"
            />
            <FiSearch className="absolute left-3 top-2.5 text-gray-400" size={18} />
          </div>

          {/* Browse Dropdown */}
          <div className="flex items-center gap-1 cursor-pointer select-none">
            <span className="text-gray-600 font-medium">Browse</span>
            <FiChevronDown size={16} className="text-gray-500" />
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4 sm:gap-6">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          className="flex items-center gap-2 px-2 py-1 rounded-full bg-[#f1f3f8] shadow-[6px_6px_14px_rgba(200,205,217,0.55),-6px_-6px_14px_rgba(255,255,255,0.95)] cursor-pointer text-sm dark:bg-[#111827]"
        >
          <FiMoon className={`text-gray-400 ${theme === "dark" ? "opacity-100" : "opacity-60"}`} />
          <div className="relative h-6 w-12 rounded-full transition bg-slate-200 dark:bg-slate-700">
            <span
              className={`absolute top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-indigo-500 transition-transform ${
                theme === "dark" ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </div>
          <FiSun className={`text-amber-500 ${theme === "light" ? "opacity-100" : "opacity-60"}`} />
        </button>

        <MessageMenu />
        <NotificationMenu />
        <ProfileMenu profileImage={myImg} />
      </div>
    </nav>
  );
}
