"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed w-full top-0 z-50 bg-black/30 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo → Always goes Home */}
        <Link
          href="/"
          className="text-yellow-500 font-bold text-xl hover:opacity-80 transition"
        >
          KJ
        </Link>

        {/* Center Navigation */}
        <div className="hidden md:flex gap-8 text-gray-300 font-medium">

          {/* Home Section Links (only useful on homepage) */}
          <Link
            href="/#experience"
            className="hover:text-yellow-500 transition"
          >
            Work
          </Link>

          <Link
            href="/#projects"
            className="hover:text-yellow-500 transition"
          >
            Projects
          </Link>

          <Link
            href="/#education"
            className="hover:text-yellow-500 transition"
          >
            Education
          </Link>

          <Link
            href="/#social"
            className="hover:text-yellow-500 transition"
          >
            Impact
          </Link>

          {/* Separate Pages */}
          <Link
            href="/entrepreneur"
            className={`hover:text-yellow-500 transition ${
              pathname === "/entrepreneur" ? "text-yellow-500" : ""
            }`}
          >
            Entrepreneur
          </Link>

          <Link
            href="/contact"
            className={`hover:text-yellow-500 transition ${
              pathname === "/contact" ? "text-yellow-500" : ""
            }`}
          >
            Contact
          </Link>
        </div>

        {/* Resume Button */}
        <div>
          <a
            href="/NMIMS_KrrishJuneja.pdf"
            download
            className="bg-yellow-500 text-black px-5 py-2 rounded-lg font-semibold hover:scale-105 transition"
          >
            Resume
          </a>
        </div>
      </div>
    </nav>
  );
}
