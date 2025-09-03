"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/quests", label: "Quests" },
  { href: "/admin", label: "Admin" },
];

export default function Nav() {
  const pathname = usePathname();
  return (
    <nav className="w-full sticky top-0 z-50 backdrop-blur bg-white/70 border-b">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-bold text-lg">XION Quest Board</Link>
        <div className="flex gap-4">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm px-3 py-1.5 rounded-full ${pathname === href ? "bg-gray-900 text-white" : "hover:bg-gray-100"}`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
