"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {

  const [open, setOpen] = useState(false);

  const [scrolled, setScrolled] =
    useState(false);

  useEffect(() => {

    const handleScroll = () => {

      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );

  }, []);

  const links = [
    {
      name: "Home",
      href: "/",
    },

    {
      name: "Properties",
      href: "/properties",
    },

    {
      name: "Cities",
      href: "/cities",
    },

    {
      name: "About",
      href: "/about",
    },

    {
      name: "Agents",
      href: "/agents",
    },

    {
      name: "Contact",
      href: "/contact",
    },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
      ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-md border-b border-gray-200"
          : "bg-transparent"
      }`}
    >

      <div className="container-custom">

        <div className="h-20 flex items-center justify-between">

          {/* LOGO */}

          <Link
            href="/"
            className="text-3xl font-extrabold tracking-tight"
          >

            <span className="text-slate-900">
              India
            </span>

            <span className="text-green-600">
              Homes
            </span>

          </Link>

          {/* DESKTOP MENU */}

          <nav className="hidden lg:flex items-center gap-10">

            {links.map((link) => (

              <Link
                key={link.name}
                href={link.href}
                className="relative text-slate-700 font-medium hover:text-green-600 transition group"
              >

                {link.name}

                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-green-600 transition-all duration-300 group-hover:w-full"></span>

              </Link>

            ))}

          </nav>

          {/* RIGHT SIDE */}

          <div className="hidden lg:flex items-center gap-4">

            <button className="border border-gray-300 px-5 py-2.5 rounded-full font-medium hover:border-green-600 hover:text-green-600 transition">
              Sign In
            </button>

            <button className="btn-primary">
              List Property
            </button>

          </div>

          {/* MOBILE BUTTON */}

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden flex flex-col gap-1"
          >

            <span
              className={`w-6 h-0.5 bg-slate-900 transition-all duration-300
              ${
                open
                  ? "rotate-45 translate-y-2"
                  : ""
              }`}
            ></span>

            <span
              className={`w-6 h-0.5 bg-slate-900 transition-all duration-300
              ${
                open
                  ? "opacity-0"
                  : ""
              }`}
            ></span>

            <span
              className={`w-6 h-0.5 bg-slate-900 transition-all duration-300
              ${
                open
                  ? "-rotate-45 -translate-y-2"
                  : ""
              }`}
            ></span>

          </button>

        </div>

      </div>

      {/* MOBILE MENU */}

      <div
        className={`lg:hidden overflow-hidden transition-all duration-500
        ${
          open
            ? "max-h-[500px] opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >

        <div className="bg-white border-t border-gray-200 shadow-lg">

          <div className="container-custom py-6 flex flex-col gap-5">

            {links.map((link) => (

              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-slate-700 font-medium hover:text-green-600 transition"
              >
                {link.name}
              </Link>

            ))}

            <div className="flex flex-col gap-4 pt-4">

              <button className="border border-gray-300 py-3 rounded-full font-medium">
                Sign In
              </button>

              <button className="btn-primary">
                List Property
              </button>

            </div>

          </div>

        </div>

      </div>

    </header>
  );
}