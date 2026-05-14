import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Fungsi sakti biar layar langsung ke paling atas tiap ganti menu
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
    setIsOpen(false); // Otomatis nutup menu mobile pas diklik
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Games", path: "/games" },
    { name: "Studios", path: "/studios" },
    { name: "Careers", path: "/careers" },
    { name: "About Us", path: "/about" },
  ];

  return (
    <nav className="bg-slate-900 text-white sticky top-0 z-50 shadow-lg border-b border-slate-800 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* LOGO & BRAND */}
          <Link
            to="/"
            onClick={scrollToTop}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 bg-gradient-to-tr from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center font-bold text-xl text-white transition-transform group-hover:rotate-6">
              T
            </div>
            <span className="font-black text-xl tracking-tighter hidden md:block group-hover:text-cyan-400 transition-colors uppercase">
              Tempat Bermain{" "}
              <span className="text-cyan-400 text-lg">Indonesia</span>
            </span>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8 text-[10px] font-black uppercase tracking-[0.2em]">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={scrollToTop}
                  className="hover:text-cyan-400 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={scrollToTop}
                className="px-5 py-2 border-2 border-cyan-500 text-cyan-500 rounded-full hover:bg-cyan-500 hover:text-slate-900 transition-all"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* MOBILE MENU BUTTON (HAMBURGER) */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-cyan-400 hover:text-white hover:bg-slate-800 focus:outline-none transition-all"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <svg
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU CONTENT - LENGKAP & BERFUNGSI */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden bg-slate-900/95 backdrop-blur-xl border-t border-slate-800 ${
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pt-4 pb-8 space-y-2 text-center flex flex-col font-black uppercase tracking-[0.2em] text-xs">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={scrollToTop}
              className="block px-3 py-5 hover:bg-slate-800/50 hover:text-cyan-400 rounded-xl transition-all border-b border-slate-800/30"
            >
              {link.name}
            </Link>
          ))}

          <div className="pt-6">
            <Link
              to="/contact"
              onClick={scrollToTop}
              className="block w-full bg-cyan-500 py-5 rounded-2xl font-black text-slate-950 text-center shadow-lg shadow-cyan-500/20 active:scale-95 transition-all"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
