"use client";

import { useState } from "react";
import Header from "@/components/header/Header";
import SideBar from "@/components/SideBar";

const AppShell = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="md:flex">
      <div
        className={`fixed left-0 top-0 h-screen w-[260px] bg-[#f1f3f8] transition-transform duration-300 z-30 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <SideBar />
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div
        className={`flex-1 flex flex-col transition-all duration-300 ${
          sidebarOpen ? "md:ml-[260px]" : "md:ml-0"
        }`}
      >
        <div
          className={`h-[50px] fixed top-0 right-0 bg-[#f1f3f8] z-20 shadow-[6px_6px_16px_rgba(200,205,217,0.6),-6px_-6px_16px_rgba(255,255,255,0.96)] transition-all duration-300 ${
            sidebarOpen ? "left-0 md:left-[260px]" : "left-0"
          }`}
        >
          <Header onToggleSidebar={() => setSidebarOpen((prev) => !prev)} />
        </div>

        <main className="mt-[70px] p-6 min-h-screen">{children}</main>
      </div>
    </div>
  );
};

export default AppShell;
