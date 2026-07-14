import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/sowthas/logo.jpg";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Courses", href: "#courses" },
  { name: "Gallery", href: "#gallery" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "bg-white/95 shadow-lg backdrop-blur-md" : "bg-white/90 backdrop-blur-sm lg:bg-white/75"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 lg:h-24 lg:px-10">
        <a href="#home" className="flex shrink-0 items-center gap-3" aria-label="SOWTHAS Fashion Academy home">
          <img
            src={logo}
            alt="SOWTHAS Fashion Academy logo"
            className="h-12 w-12 rounded-full object-cover ring-2 ring-[#E8D7B5] sm:h-14 sm:w-14"
          />
          <div>
            <h1 className="font-serif text-xl font-bold tracking-[2px] text-[#B57A2B] sm:text-2xl lg:text-3xl">
              SOWTHAS
            </h1>
            <p className="-mt-1 text-xs italic text-gray-600 sm:text-sm">Fashion Academy</p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="relative text-[15px] font-medium text-gray-700 transition duration-300 hover:text-[#B57A2B] after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-0 after:bg-[#B57A2B] after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.name}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="#contact"
            className="rounded-full bg-gradient-to-r from-[#C58B35] to-[#A86A16] px-8 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:scale-105"
          >
            Admission Open
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenu((value) => !value)}
          className="rounded-full p-2 text-[#2D2D2D] lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileMenu ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {mobileMenu && (
        <div className="border-t border-[#E8D7B5] bg-white shadow-xl lg:hidden">
          <div className="flex flex-col gap-5 px-6 py-6">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenu(false)}
                className="text-base font-medium text-gray-700 hover:text-[#B57A2B]"
              >
                {item.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenu(false)}
              className="rounded-full bg-[#B57A2B] py-3 text-center font-semibold text-white"
            >
              Admission Open
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
