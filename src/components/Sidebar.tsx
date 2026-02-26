"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import ProfileCard from "./ProfileCard";
import SocialLinks from "./SocialLinks";
import NavMenu from "./NavMenu";
import type { Profile } from "@/types";

interface SidebarProps {
  profile: Profile;
}

export default function Sidebar({ profile }: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarContent = (
    <>
      <ProfileCard
        name={profile.name}
        title={profile.title}
        avatar={profile.avatar}
      />
      <SocialLinks links={profile.social} />
      <NavMenu onItemClick={() => setMobileOpen(false)} />
    </>
  );

  return (
    <>
      {/* Mobile header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 h-14 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <span className="text-lg font-bold text-gray-900">{profile.name}</span>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/30"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile slide-in sidebar */}
      <aside
        className={`lg:hidden fixed top-14 left-0 bottom-0 z-40 w-72 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out overflow-y-auto ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col items-center px-6 py-8">
          {sidebarContent}
        </div>
      </aside>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:items-center lg:fixed lg:top-0 lg:left-0 lg:bottom-0 lg:w-72 lg:px-6 lg:py-10 lg:bg-white lg:border-r lg:border-gray-200 lg:overflow-y-auto">
        {sidebarContent}
      </aside>
    </>
  );
}
