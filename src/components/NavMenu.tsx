"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, FolderOpen, Video, MessageSquare } from "lucide-react";

const navItems = [
  { href: "/", label: "主页", icon: Home },
  { href: "/projects", label: "个人项目", icon: FolderOpen },
  { href: "/videos", label: "视频分享", icon: Video },
  { href: "/guestbook", label: "欢迎留言", icon: MessageSquare },
];

interface NavMenuProps {
  onItemClick?: () => void;
}

export default function NavMenu({ onItemClick }: NavMenuProps) {
  const pathname = usePathname();

  return (
    <nav className="mt-6 w-full">
      <ul className="space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onItemClick}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-gray-100 text-gray-900"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
