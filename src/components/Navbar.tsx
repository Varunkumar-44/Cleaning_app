import React, { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const handleQuoteClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // If on homepage, smooth scroll to contact, else navigate
    if (window.location.pathname === "/") {
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        e.preventDefault();
        contactSection.scrollIntoView({ behavior: "smooth" });
        closeMenu();
      }
    }
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <nav
      className={`sticky top-0 w-full bg-white z-50 transition-all duration-300 border-b border-[#E8F0E9] ${
        scrolled ? "shadow-[0_2px_20px_rgba(13,43,78,0.07)]" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex justify-between items-center h-[80px]">
          {/* Logo */}
          <Link to="/" onClick={closeMenu} className="flex-shrink-0">
            <img
              src="/logo.png"
              alt="Noor Alfaz Logo"
              className="h-12 w-auto object-contain"
              onError={(e) => {
                // Fallback text if logo.png is missing
                const target = e.target as HTMLImageElement;
                target.style.display = "none";
                target.nextElementSibling?.classList.remove("hidden");
              }}
            />
            <span className="hidden font-display font-bold text-[#0D2B4E] text-xl">
              Noor Alfaz
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex flex-1 justify-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `font-body text-[15px] transition-colors relative py-2 ${
                    isActive
                      ? 'text-[#3A8C3F] font-semibold after:content-[""] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-[#3A8C3F]'
                      : "text-[#0D2B4E] hover:text-[#3A8C3F]"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex flex-shrink-0">
            <Link
              to="/contact"
              onClick={handleQuoteClick}
              className="bg-[#0D2B4E] text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-[#3A8C3F] transition-colors duration-200"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-[#0D2B4E] hover:text-[#3A8C3F] focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden absolute top-[80px] left-0 w-full bg-white transition-all duration-300 ease-in-out border-b border-[#E8F0E9] ${
          isOpen
            ? "max-h-[400px] opacity-100 visible"
            : "max-h-0 opacity-0 invisible"
        } overflow-hidden`}
      >
        <div className="px-6 py-6 flex flex-col">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={closeMenu}
              className={({ isActive }) =>
                `flex items-center h-12 border-b border-[#E8F0E9] font-body text-[15px] ${
                  isActive ? "text-[#3A8C3F] font-semibold" : "text-[#0D2B4E]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <Link
            to="/contact"
            onClick={handleQuoteClick}
            className="mt-6 w-full text-center bg-[#0D2B4E] text-white px-5 py-3 rounded-lg font-semibold hover:bg-[#3A8C3F] transition-colors duration-200"
          >
            Get a Quote
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
