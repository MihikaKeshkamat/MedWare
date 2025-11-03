import React, { useRef, useEffect, useState } from "react";
import LoginBtn from "./Login-Button";
import LogoHorizontal from "../img/logo.svg";
import { useGlobalContext } from "./context";
import { NavLink } from "react-router-dom";
import cancelIcon from "../img/cross icon.svg";

const Header = () => {
  const { currentUser } = useGlobalContext();
  const [dropdown, setDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdownMenu = () => {
    setDropdown(!dropdown);
  };

  const handleClickOutsideDropdown = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setDropdown(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutsideDropdown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutsideDropdown);
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-white shadow-md">
      <div className="flex justify-between lg:justify-around items-center px-6 py-3">
        {/* Logo */}
        <figure className="h-14 w-auto">
          <img
            src={LogoHorizontal}
            alt="Medware Logo"
            className="h-full w-full object-contain"
          />
        </figure>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex gap-6 text-lg items-center">
          {currentUser ? (
            <div className="flex gap-6 items-center">
              <NavLink to="/" className="hover:text-teal-500">
                Predictor
              </NavLink>
              <NavLink to="/dashboard" className="hover:text-teal-500">
                Dashboard
              </NavLink>
              <NavLink to="/contactdoctor" className="hover:text-teal-500">
                Consult
              </NavLink>
            </div>
          ) : (
            <>
              <a href="#services" className="hover:text-teal-500">
                Services
              </a>
              <a href="#about" className="hover:text-teal-500">
                About Us
              </a>
            </>
          )}
          <LoginBtn />
        </nav>

        {/* Mobile Hamburger Menu */}
        <button
          className="block lg:hidden focus:outline-none"
          onClick={toggleDropdownMenu}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.8}
            stroke="currentColor"
            className="w-8 h-8 hover:rotate-180 transition-transform duration-300"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {dropdown && (
        <div
          ref={dropdownRef}
          className="fixed top-20 right-5 bg-white shadow-xl rounded-lg p-5 flex flex-col gap-3 w-64 border border-gray-200 lg:hidden transition-all duration-300"
        >
          <button
            className="w-full flex justify-end mb-3 hover:scale-110 transition-transform"
            onClick={() => setDropdown(false)}
          >
            <img src={cancelIcon} alt="Close Menu" className="w-7" />
          </button>

          <nav className="flex flex-col gap-3 text-gray-700 font-medium">
            {currentUser ? (
              <>
                <NavLink
                  to="/"
                  className="p-2 hover:text-teal-500 text-center"
                  onClick={() => setDropdown(false)}
                >
                  Predictor
                </NavLink>
                <div className="border-t border-gray-300 my-1.5" />
                <NavLink
                  to="/dashboard"
                  className="p-2 hover:text-teal-500 text-center"
                  onClick={() => setDropdown(false)}
                >
                  Dashboard
                </NavLink>
                <div className="border-t border-gray-300 my-1.5" />
                <NavLink
                  to="/contactdoctor"
                  className="p-2 hover:text-teal-500 text-center"
                  onClick={() => setDropdown(false)}
                >
                  Consult
                </NavLink>
              </>
            ) : (
              <>
                <a
                  href="#services"
                  className="p-2 text-center hover:text-teal-500"
                  onClick={() => setDropdown(false)}
                >
                  Services
                </a>
                <div className="border-t border-gray-300 my-1.5" />
                <a
                  href="#about"
                  className="p-2 text-center hover:text-teal-500"
                  onClick={() => setDropdown(false)}
                >
                  About Us
                </a>
              </>
            )}
            <div className="border-t border-gray-300 my-1.5" />
            <LoginBtn />
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
