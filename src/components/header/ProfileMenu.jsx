"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { neoCard, neoInset, neoRaised } from "../dashboard/neoStyles";

const ProfileMenu = ({
  profileImage,
  name = "Maskur Ahmed",
  email = "maskur@example.com",
}) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Open profile menu"
        className={`relative rounded-full p-1 cursor-pointer ${neoRaised} border border-transparent`}
      >
        <Image
          src={profileImage}
          width={40}
          height={40}
          alt="Profile"
          className="rounded-full border-2 border-purple-400 bg-white"
        />
      </button>

      {open && (
        <div
          ref={menuRef}
          className={`absolute right-0 mt-3 w-64 ${neoCard} p-4 z-30`}
        >
          <div className="flex items-center gap-3">
            <Image
              src={profileImage}
              width={48}
              height={48}
              alt="Profile"
              className="rounded-full border-2 border-purple-400 bg-white"
            />
            <div>
              <p className="text-sm font-semibold text-gray-800">{name}</p>
              <p className="text-xs text-gray-500">{email}</p>
            </div>
          </div>
          <div className="mt-4 space-y-2 text-sm text-gray-700">
            <button
              className={`w-full text-left px-3 py-2 rounded-xl ${neoRaised}`}
            >
              View profile
            </button>
            <button
              className={`w-full text-left px-3 py-2 rounded-xl ${neoRaised}`}
            >
              Settings
            </button>
            <button
              className={`w-full text-left px-3 py-2 rounded-xl text-rose-600 ${neoInset}`}
            >
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileMenu;
