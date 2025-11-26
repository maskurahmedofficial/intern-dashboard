"use client";

import { useEffect, useRef, useState } from "react";
import { FiBell } from "react-icons/fi";
import { neoCard, neoRaised } from "../dashboard/neoStyles";

const notifications = [
  { id: 1, title: "New order received", time: "Just now" },
  { id: 2, title: "Payment confirmed", time: "5 min ago" },
  { id: 3, title: "Stock alert: Laptops", time: "1 hr ago" },
];

const NotificationMenu = () => {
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
        aria-label="Open notifications"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`relative p-2 rounded-full cursor-pointer ${neoRaised}`}
      >
        <FiBell size={20} className="text-gray-600" />
        <span className="absolute -top-1 -right-1 w-2 h-2 bg-pink-400 rounded-full" />
      </button>

      {open && (
        <div
          ref={menuRef}
          className={`absolute right-0 mt-3 w-72 ${neoCard} p-4 z-30`}
        >
          <div className="flex items-center justify-between mb-3 text-sm font-semibold text-gray-800">
            Notifications
            <span className="text-xs text-indigo-500 cursor-pointer">Mark all read</span>
          </div>
          <div className="space-y-2 text-sm text-gray-700">
            {notifications.map((item) => (
              <div
                key={item.id}
                className="rounded-xl px-3 py-2 bg-[#f1f3f8] shadow-[inset_4px_4px_10px_rgba(200,205,217,0.65),inset_-4px_-4px_10px_rgba(255,255,255,0.95)]"
              >
                <p className="font-medium">{item.title}</p>
                <p className="text-xs text-gray-500">{item.time}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationMenu;
