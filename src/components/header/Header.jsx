"use client";
import { FiSearch, FiChevronDown, FiMenu } from "react-icons/fi";
import myImg from "../../../public/maskur.png";
import ProfileMenu from "./ProfileMenu";
import NotificationMenu from "./NotificationMenu";
import MessageMenu from "./MessageMenu";

export default function Header({ onToggleSidebar }) {
  return (
    <nav className="relative w-full px-4 sm:px-6 py-3 flex items-center justify-between bg-[#f1f3f8] shadow-[6px_6px_14px_rgba(200,205,217,0.55),-6px_-6px_14px_rgba(255,255,255,0.95)]">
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
        <MessageMenu />
        <NotificationMenu />
        <ProfileMenu profileImage={myImg} />
      </div>
    </nav>
  );
}
