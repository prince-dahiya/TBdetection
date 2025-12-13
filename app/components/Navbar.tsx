"use client";

import { useState, useEffect } from "react";
import { Menu, X, Stethoscope, ShieldCheck, ScanSearch, UserCog } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { name: "Doctors", href: "/doctors", icon: <Stethoscope size={18} /> },
    { name: "Prevention Tips", href: "/precautions", icon: <ShieldCheck size={18} /> },
    { name: "X-Ray Scan", href: "/xray", icon: <ScanSearch size={18} /> },
    { name: "Admin", href: "/admin", small: true, icon: <UserCog size={16} /> },
  ];

  return (
    <>
      <nav
        className={`fixed top-3 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 backdrop-blur-md rounded-full px-4 py-2 w-[95%] md:w-[85%]
        ${scrolled ? "bg-white shadow-xl scale-95" : "bg-white shadow-sm"}`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center px-3 py-2">
          <h1 className="text-2xl font-bold text-blue-700"><a href="/">TBscan</a></h1>
          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8 font-medium">
            {menuItems.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                className={`flex items-center gap-2 text-gray-900 hover:text-blue-600 transition relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full ${item.small ? "text-sm " : "text-lg"}`}
              >
                {item.icon} {item.name}
              </a>
            ))}

            <a
            href="/tb"
            className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full shadow-sm text-center hover:bg-blue-200 transition font-semibold"
            onClick={() => setOpen(false)}
          >
            Detect TB
          </a>
          </div>

          {/* Mobile Button */}
          <button className="md:hidden" onClick={() => setOpen(!open)}>
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg z-40 transform transition-transform duration-300
        ${open ? "translate-x-0" : "translate-x-full"} md:hidden`}
      >
        <div className="p-6 flex flex-col gap-6 mt-20 animate-slide-down">
          {menuItems.map((item, idx) => (
            <a
              key={idx}
              href={item.href}
              className={`flex items-center gap-2 text-gray-900 hover:text-blue-600 transition ${item.small ? "text-sm" : "text-lg font-semibold"}`}
              onClick={() => setOpen(false)}
            >
              {item.icon} {item.name}
            </a>
          ))}

          <a
            href="/tb"
            className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full shadow-sm text-center hover:bg-blue-200 transition font-semibold"
            onClick={() => setOpen(false)}
          >
            Detect TB
          </a>
        </div>
      </div>

      {open && <div className="fixed inset-0 bg-black/30 z-30 md:hidden" onClick={() => setOpen(false)} />}      

      <style>{`
        @keyframes slide-down {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-down { animation: slide-down 0.2s ease-out; }
      `}</style>
    </>
  );
}
