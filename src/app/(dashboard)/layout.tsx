"use client";

import Sidebar from "@/components/common/Sidebar";
import Topbar from "@/components/common/Topbar";
import { useState } from "react";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [collapsed, setCollapsed] = useState(false);
  const [collapsedMobile, setCollapsedMobile] = useState(false);

  const mobileToggle = () => {
    setCollapsedMobile(!collapsedMobile);
  };

  return (
    <>
      <div className="flex h-screen">
        <div
          className={`fixed left-0 top-0  z-10 h-full bg-white  border-r border-gray-300  ${
            collapsedMobile
              ? "translate-x-0 "
              : "translate-x-[-100%] lg:translate-x-0 "
          } transition-all`}>
          <Sidebar
            toggleHandleMobile={() => setCollapsedMobile(false)}
            collapsed={collapsed}
            toggleHandle={setCollapsed}
          />
        </div>
        <div
          className={`flex-1 flex flex-col ${
            collapsed ? "ml-20" : "lg:ml-64 ml-0"
          } transition-all`}>
          <div
            className={`fixed top-0  transition-all w-full right-0 z-[8]  ${
              collapsed ? "pl-20" : "lg:pl-64 pl-0"
            }`}>
            <Topbar toggleHandle={mobileToggle} />
          </div>
          <main className="flex-1 px-8 pb-20  bg-gray-50 pt-32">
            <div
              className="border border-gray-300 rounded-xl bg-white h-full  flex flex-1 justify-center"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(135deg, #f3f4f6 0px, #f3f4f6 1px, transparent 1px, transparent 20px)",
              }}>
              {children}
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
