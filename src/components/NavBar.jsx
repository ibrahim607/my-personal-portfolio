import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function NavbarDefault() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-transparent">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center space-x-3 rtl:space-x-reverse"
        >
          <span className="self-center text-2xl font-semibold whitespace-nowrap text-amber-50 hover:text-blue-700">
            IY
          </span>
        </Link>

        {/* Collapse button (visible on small screens) */}
        <button
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-white rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:hover:bg-gray-700 text-center"
          onClick={() => setIsOpen(!isOpen)}
          aria-controls="navbar-links"
          aria-expanded={isOpen}
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={
                isOpen
                  ? "M6 18L18 6M6 6l12 12" // X icon
                  : "M4 6h16M4 12h16M4 18h16" // Hamburger
              }
            />
          </svg>
        </button>

        {/* Links */}
        <div
          className={`${
            isOpen
              ? "flex flex-col items-center justify-center h-screen"
              : "hidden"
          } w-full md:block md:w-auto`}
          id="navbar-links"
        >
          <ul className="flex flex-col font-medium p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-transparent md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0">
            <li>
              <Link
                to="/"
                className="block py-2 px-3 text-amber-50 text-xl md:hover:bg-transparent md:border-0 md:hover:text-blue-500 md:p-0"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/projects"
                className="block py-2 px-3 text-amber-50 text-xl md:hover:bg-transparent md:border-0 md:hover:text-blue-500 md:p-0"
                onClick={() => setIsOpen(false)}
              >
                Projects
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="block py-2 px-3 text-amber-50 text-xl md:hover:bg-transparent md:border-0 md:hover:text-blue-500 md:p-0"
                onClick={() => setIsOpen(false)}
              >
                Contact Me
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="block py-2 px-3 text-amber-50 text-xl md:hover:bg-transparent md:border-0 md:hover:text-blue-500 md:p-0"
                onClick={() => setIsOpen(false)}
              >
                About Me
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
