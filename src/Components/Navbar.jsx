import React, { useState } from "react";
import { RiMenu3Line, RiCloseLine } from "@remixicon/react";
import { FaDownload } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-zinc-900/90 backdrop-blur-md shadow-lg">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-16 py-4">

        {/* Logo */}
        <a
          href="#"
          className="text-2xl font-bold text-white tracking-wide"
        >
          Lavkush<span className="text-red-500">.</span>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-white font-medium">

          <li>
            <a
              href="#About"
              className="hover:text-red-500 transition duration-300"
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#Experience"
              className="hover:text-red-500 transition duration-300"
            >
              Experience
            </a>
          </li>

          <li>
            <a
              href="#Project"
              className="hover:text-red-500 transition duration-300"
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#footer"
              className="hover:text-red-500 transition duration-300"
            >
              Contact
            </a>
          </li>

          {/* <a
            href="/Lavkush_Resume.pdf"
            target="_blank"
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-5 py-2 rounded-full transition duration-300"
          >
            <FaDownload />
            Resume
          </a> */}

        </ul>

        {/* Mobile Button */}

        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <RiCloseLine size={30} />
          ) : (
            <RiMenu3Line size={30} />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}

      {menuOpen && (
        <div className="md:hidden bg-zinc-900 border-t border-zinc-700">

          <ul className="flex flex-col text-center py-6 gap-6 text-white">

            <a href="#About" onClick={closeMenu}>
              <li>About</li>
            </a>

            <a href="#Experience" onClick={closeMenu}>
              <li>Experience</li>
            </a>

            <a href="#Project" onClick={closeMenu}>
              <li>Projects</li>
            </a>

            <a href="#footer" onClick={closeMenu}>
              <li>Contact</li>
            </a>

            {/* <a
              href="/Lavkush_Resume.pdf"
              target="_blank"
              className="bg-red-600 w-44 mx-auto py-2 rounded-full flex items-center justify-center gap-2"
            >
              <FaDownload />
              Resume
            </a> */}

          </ul>

        </div>
      )}
    </header>
  );
};

export default Navbar;