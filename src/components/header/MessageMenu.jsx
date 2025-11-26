"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FiMessageCircle } from "react-icons/fi";
import { neoCard, neoRaised } from "../dashboard/neoStyles";
import avatar from "../../../public/avatar/Avatar1.png";

const messages = [
  { id: 1, sender: "Jenny Wilson", preview: "Can you check the invoice?", time: "2m ago" },
  { id: 2, sender: "Cameron", preview: "Meeting moved to 3pm.", time: "15m ago" },
  { id: 3, sender: "Leslie", preview: "Product photos updated.", time: "1h ago" },
];

const MessageMenu = () => {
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
        aria-label="Open messages"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`relative p-2 rounded-full cursor-pointer ${neoRaised}`}
      >
        <FiMessageCircle size={20} className="text-gray-600" />
        <span className="absolute -top-1 -right-1 w-2 h-2 bg-pink-400 rounded-full" />
      </button>

      {open && (
        <div
          ref={menuRef}
          className={`absolute right-0 mt-3 w-72 ${neoCard} p-4 z-30`}
        >
          <div className="flex items-center justify-between mb-3 text-sm font-semibold text-gray-800">
            Messages
            <span className="text-xs text-indigo-500 cursor-pointer">New</span>
          </div>
          <div className="space-y-2 text-sm text-gray-700">
            {messages.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-xl px-3 py-2 bg-[#f1f3f8] shadow-[inset_4px_4px_10px_rgba(200,205,217,0.65),inset_-4px_-4px_10px_rgba(255,255,255,0.95)]"
              >
                <Image
                  src={avatar}
                  width={32}
                  height={32}
                  alt={item.sender}
                  className="rounded-full"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold truncate">{item.sender}</p>
                  <p className="text-xs text-gray-500 truncate">{item.preview}</p>
                </div>
                <span className="text-xs text-gray-400">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MessageMenu;
