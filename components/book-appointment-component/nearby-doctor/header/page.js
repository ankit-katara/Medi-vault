"use client";

import { useState } from "react";
import Link from "next/link";
import { FaLink } from "react-icons/fa";
import { CgMenuRightAlt } from "react-icons/cg";
import Navigation from "./navigation/page";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between flex-wrap">
        {/* Logo */}
        <div className="text-2xl font-semibold text-primary-blue">
          <Link href="/" className="flex items-center gap-1">
            <p className="text-sky-600">Medi</p>
            <p className="mt-1">
              <FaLink />
            </p>
            <p className="text-green-600">Link</p>
          </Link>
        </div>

        {/* Mobile Menu Toggle (Hamburger Icon) */}
        <div className="md:hidden flex items-center">
          <button
            onClick={toggleMenu}
            className="text-blue-800 text-2xl focus:outline-none"
          >
            <CgMenuRightAlt />
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex flex-1 max-w-lg mx-4">
          <div className="flex space-x-6 font-bold text-blue-800 mt-1 hover:cursor-pointer">
            <Link href="/book-appointment/nearby-doctor">
              <p className="text-blue-800">Find Doctors</p>
            </Link>
            <p>Video Consult</p>
            <p>Surgeries</p>
          </div>
        </div>

        {/* Icons and Button */}
        <div className="hidden md:flex items-center space-x-6 mb-2">
          <Navigation />
        </div>

        {/* Mobile Navigation */}
        <div
          className={`${menuOpen ? "block" : "hidden"
            } w-full md:hidden flex flex-col space-y-4 mt-4`}
        >
          {/* Navigation Links for Mobile */}
          <div className="flex flex-col space-y-4 font-bold text-blue-800 mt-1 hover:cursor-pointer">
            <p className="text-red-600 underline text-sm">Find Doctors</p>
            <p className="text-sm">Video Consult</p>
            <p className="text-sm">Surgeries</p>
          </div>

          {/* Additional Navigation (Component) */}
          <Navigation />
        </div>



      </div>
    </header>
  );
};

export default Header;
