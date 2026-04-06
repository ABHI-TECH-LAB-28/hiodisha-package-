import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.jpeg";

const navItems = [
  { label: "Packages", path: "/" },
  { label: "Destinations", path: "/destinations" },
  { label: "Services", path: "/services" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md border-b"
          : "bg-black/50 backdrop-blur-md"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-4">

        {/* LOGO FIX */}
        <Link to="/" className="flex items-center gap-2 bg-white px-2 py-1 rounded-lg shadow">
          <img src={logo} alt="HI ODISHA" className="h-10 w-auto object-contain" />
        </Link>

        {/* NAV LINKS */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-sm font-semibold transition-colors hover:text-orange-500 ${
                location.pathname === item.path
                  ? "text-orange-500"
                  : scrolled
                  ? "text-gray-800"
                  : "text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* RIGHT SIDE */}
        <div className="hidden md:flex items-center gap-4">

          {/* PHONE FIX */}
          <a
            href="tel:+919124584646"
            className={`flex items-center gap-1 text-sm font-semibold ${
              scrolled ? "text-gray-800" : "text-white"
            }`}
          >
            <Phone className="w-4 h-4" />
            +91 91245 84646
          </a>

          {/* WHATSAPP FIX */}
          <a
            href="https://wa.me/919124584646?text=Hi%20I%20want%20to%20book%20a%20trip"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="bg-orange-500 hover:bg-orange-600 text-white border-0">
              Book Now
            </Button>
          </a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? (
            <X className={`w-6 h-6 ${scrolled ? "text-black" : "text-white"}`} />
          ) : (
            <Menu className={`w-6 h-6 ${scrolled ? "text-black" : "text-white"}`} />
          )}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-white shadow-md">
          <div className="flex flex-col p-4 gap-4">

            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setOpen(false)}
                className={`text-sm font-semibold ${
                  location.pathname === item.path
                    ? "text-orange-500"
                    : "text-gray-700"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <a href="tel:+919124584646" className="text-gray-800 font-semibold">
              📞 +91 91245 84646
            </a>

            <a
              href="https://wa.me/919124584646?text=Hi%20I%20want%20to%20book%20a%20trip"
              target="_blank"
            >
              <Button className="w-full bg-orange-500 text-white">
                Book Now
              </Button>
            </a>

          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;