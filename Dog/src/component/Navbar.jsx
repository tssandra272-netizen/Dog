import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  PawPrint,
  Menu,
  X,
  Heart,
  Home,
  Info,
} from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", path: "/", icon: Home },
    { name: "Favorites", path: "/favorites", icon: Heart },
    { name: "About", path: "/about", icon: Info },
  ];

  return (
    <nav className="bg-[#101322] border border-white/10 rounded-b-3xl px-6 py-4 sticky top-0 z-50">

      <div className="max-w-[1450px] mx-auto flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">

          <div className="bg-[#FFC400] p-2 rounded-full">
            <PawPrint size={30} className="text-black" />
          </div>

          <h1 className="text-white text-2xl font-bold">
            Dog Gallery
          </h1>

        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-5">

          {links.map((link) => {
            const Icon = link.icon;

            return (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition ${
                    isActive
                      ? "bg-[#FFC400] text-black"
                      : "text-white hover:bg-white/10"
                  }`
                }
              >
                <Icon size={20} />
                {link.name}
              </NavLink>
            );
          })}

        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden flex flex-col gap-3 mt-5">

          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setOpen(false)}
              className="text-white p-3 rounded-xl hover:bg-white/10"
            >
              {link.name}
            </Link>
          ))}

        </div>
      )}

    </nav>
  );
}