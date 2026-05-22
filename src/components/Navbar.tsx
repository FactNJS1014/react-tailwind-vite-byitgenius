// import React from "react";
import { useState } from "react";
import { Link } from "react-router";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <nav className="bg-blue-500 mb-6 text-white bg-linear-to-tr from-blue-600 to-blue-400">
        <div className="container mx-auto flex items-center justify-between p-4">
          {/* logo & brand */}
          <a className="text-xl font-bold hover:text-gray-200" href="#">
            MyBrand
          </a>
          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-4">
            <li>
              <Link to="/" className="hover:text-gray-200 ">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-gray-200 ">
                About
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-gray-200 ">
                Services
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-gray-200 ">
                Contact
              </Link>
            </li>
          </ul>

          {/* Hamburger Menu */}
          <button
            className="md:hidden cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16m-7 6h7"
              />
            </svg>
          </button>
        </div>
        {/* Mobile Menu */}

        <ul
          className={`md:hidden flex flex-col space-y-4 p-4 transition-all duration-1000 ease-in-out transform ${isOpen ? "opacity-100 translate-y-0" : "hidden"}`}
        >
          <li>
            <Link to="/" className="hover:text-gray-200 ">
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-gray-200 ">
              About
            </Link>
          </li>
          <li>
            <Link to="/services" className="hover:text-gray-200 ">
              Services
            </Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-gray-200 ">
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
}
