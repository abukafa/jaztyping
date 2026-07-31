"use client";
import React from "react";
import Link from "next/link";
import UserDropdown from "./UserDropdown";

export default function Navbar({
  activeTab = "Lessons",
  onTabChange = () => {},
}) {
  const navItems = [
    { id: "Lessons", label: "Lessons" },
    { id: "Tests", label: "Tests" },
    { id: "Games", label: "Games" },
    { id: "Progress", label: "Progress", hasDropdown: false },
    { id: "Themes", label: "Themes" },
  ];

  return (
    <header className="sky-header-bg text-white shadow-md relative z-[999999]">
      {/* Decorative Floating Clouds */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-25">
        <div className="absolute top-1 left-10 w-20 h-10 bg-white rounded-full blur-xs animate-float" />
        <div className="absolute top-4 left-24 w-12 h-6 bg-white rounded-full blur-xs" />
        <div
          className="absolute top-2 right-1/3 w-28 h-12 bg-white rounded-full blur-xs animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-1.5 group">
              <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white drop-shadow flex items-center">
                <span>jaz-typing</span>
                <span className="text-sm sm:text-base font-normal text-sky-100 ml-0.5 opacity-90">
                  .com
                </span>
              </div>
            </Link>
          </div>

          {/* Center Navigation Menus */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`
                    relative px-3 py-2 rounded-lg font-bold text-sm lg:text-base transition-all duration-200 flex items-center gap-1
                    ${
                      isActive
                        ? "bg-white/20 text-white shadow-inner border-b-2 border-yellow-400"
                        : "text-sky-100 hover:bg-white/10 hover:text-white"
                    }
                  `}
                >
                  <span>{item.label}</span>
                  {item.hasDropdown && (
                    <span className="text-xs ml-0.5 opacity-80">▼</span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right User Profile Button & Glassmorphic Dropdown */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-xs font-semibold text-sky-100 hover:text-white transition-colors bg-white/10 px-2.5 py-1.5 rounded-md hidden sm:inline-block"
            >
              ← Beranda
            </Link>
            <UserDropdown />
          </div>
        </div>

        {/* Mobile Navigation Bar */}
        <div className="flex md:hidden overflow-x-auto py-2 space-x-2 border-t border-white/10 no-scrollbar">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`
                px-3 py-1.5 rounded-md text-xs font-bold whitespace-nowrap
                ${
                  activeTab === item.id
                    ? "bg-white/25 text-white underline decoration-yellow-400 decoration-2"
                    : "text-sky-100"
                }
              `}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
