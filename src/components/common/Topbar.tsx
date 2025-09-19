"use client";
import { Menu } from "lucide-react";
import Link from "next/link";
import React, { FC } from "react";
import { useState, useRef } from "react";

interface TopbarProps {
  toggleHandle: () => void;
}

const Topbar: FC<TopbarProps> = ({ toggleHandle }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu on outside click
  React.useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) {
      document.addEventListener("mousedown", handleClick);
    }
    return () => document.removeEventListener("mousedown", handleClick);
  }, [menuOpen]);

  return (
    <header className="flex  items-center justify-between px-8 py-4 border-b border-gray-300 bg-white">
      <div className="flex items-center gap-4">
        <span className="cursor-pointer block lg:hidden" onClick={toggleHandle}>
          <Menu />
        </span>
        <input
          type="text"
          placeholder="Search"
          className="border focus:outline-none lg:block hidden border-gray-300 rounded px-3 py-2 w-80"
        />
      </div>
      <div className="flex items-center gap-6">
        <button className="relative">
          <span className="material-icons text-gray-400">notifications</span>
        </button>
        <div className="relative" ref={menuRef}>
          <button
            className="flex cursor-pointer items-center gap-2 focus:outline-none"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Open user menu">
            <span className="w-8 h-8 rounded-full bg-gray-200" />
            <span className="font-medium text-gray-700">Tom Cook</span>
            <span className="ml-1 text-gray-400">▼</span>
          </button>
          {menuOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-300 rounded  z-10">
              <Link
                href="/profile"
                className="block px-4 py-2 hover:bg-gray-100 cursor-pointer hover:rounded text-gray-700">
                Profile
              </Link>
              <button className="block w-full text-left px-4 py-2 cursor-pointer hover:bg-gray-100 text-gray-700">
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;
