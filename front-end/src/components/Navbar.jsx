import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Coffee, Menu as MenuIcon, X } from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/menu", label: "Menu" },
    { to: "/gallery", label: "Gallery" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-latte-50/95 backdrop-blur-md shadow-sm">
      <div className="max-w-6xl mx-auto py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-espresso-800 flex items-center justify-center">
            <Coffee className="w-4 h-4 text-latte-50" />
          </div>
          <span className="font-semibold text-lg text-espresso-800 tracking-tight">
            Kopi Nusantara
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  isActive ? "nav-link-active relative pb-0.5" : "nav-link"
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-caramel-600 rounded-full"></span>
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <Link to="/contact" className="hidden md:inline-block btn-dark">
          Kunjungi Kami
        </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-latte-200 text-espresso-800 cursor-pointer"
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <MenuIcon className="w-5 h-5" />
          )}
        </button>
      </div>

      {isOpen && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-latte-200 bg-latte-50"
        >
          <ul className="px-5 py-4 space-y-1">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-xl text-sm font-medium ${
                      isActive
                        ? "bg-caramel-600/10 text-caramel-600"
                        : "text-espresso-800/70 hover:bg-latte-200"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-2">
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="block text-center btn-dark w-full py-3"
              >
                Kunjungi Kami
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
