"use client";

import { useState } from "react";
import Header from "@/components/header/Header";
import SideBar from "@/components/SideBar";

const AppShell = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="md:flex">
      <div
        className={`fixed left-0 top-0 h-screen w-[260px] bg-white transition-transform duration-300 z-30 ${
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
          className={`h-[50px] fixed top-0 right-0 bg-white z-20 transition-all duration-300 ${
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
