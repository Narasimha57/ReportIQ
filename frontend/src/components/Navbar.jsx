import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navStructure = [
    {
      label: "Reports",
      path: "#",
      dropdownItems: [
        { label: "Financial Reports", path: "/financial-reports" },
        { label: "Board Meeting Outcomes", path: "/board-meeting-outcomes" },
        { label: "Company Outcomes", path: "/company-outcomes" },
      ],
    },
    {
      label: "News",
      path: "#",
      dropdownItems: [
        { label: "Upcoming Events List", path: "/upcoming-events-list" },
      ],
    },
    {
      label: "IPO",
      path: "/ipo",
    },
    {
      label: "Q&A",
      path: "/qa",
    },
    {
      label: "About",
      path: "#",
    },
  ];

  const toggleMobileDropdown = (label) => {
    setOpenDropdown(openDropdown === label ? null : label);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-sm border-b border-gray-100 py-3"
          : "bg-white/95 border-b border-transparent py-4"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-16 xl:px-20">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-3 sm:gap-4 group z-50">
            <div className="relative flex-shrink-0">
              <img
                src="/logo_reportIQ.png"
                alt="ReportIQ Logo"
                className="relative w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-slate-900 leading-none">
                ReportIQ
              </span>
              {/* Added gap as requested */}
              <span className="hidden sm:block text-[9px] sm:text-[11px] md:text-xs text-slate-500 font-medium tracking-wide uppercase mt-1 sm:mt-1.5">
                Clear data. Better decisions.
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
            {navStructure.map((item) => (
              <div
                key={item.label}
                className="relative group/menu"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  to={item.path}
                  className={`relative py-2 text-sm xl:text-base font-semibold transition-colors duration-200 ${
                    isActive(item.path) ||
                    (item.dropdownItems &&
                      item.dropdownItems.some((i) => isActive(i.path)))
                      ? "text-teal-700"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-1 left-0 w-full h-0.5 bg-teal-600 transform origin-center transition-transform duration-200 ${
                      isActive(item.path) ||
                      (item.dropdownItems &&
                        item.dropdownItems.some((i) => isActive(i.path)))
                        ? "scale-x-100"
                        : "scale-x-0 group-hover/menu:scale-x-100"
                    }`}
                  ></span>
                </Link>

                {/* Desktop Dropdown */}
                {item.dropdownItems && (
                  <div className="absolute left-1/2 -translate-x-1/2 pt-6 w-64 opacity-0 invisible group-hover/menu:opacity-100 group-hover/menu:visible transition-all duration-200 transform origin-top top-full">
                    <div className="bg-white rounded-lg shadow-xl w-full border border-gray-100 overflow-hidden ring-1 ring-black ring-opacity-5 py-2">
                      {item.dropdownItems.map((dropItem) => (
                        <Link
                          key={dropItem.path}
                          to={dropItem.path}
                          className={`block px-5 py-3 text-sm font-medium transition-colors duration-150 ${
                            isActive(dropItem.path)
                              ? "bg-teal-50 text-teal-700"
                              : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                          }`}
                        >
                          {dropItem.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Mobile/Tablet Menu Button */}
          <button
            className="lg:hidden relative w-10 h-10 flex items-center justify-center text-slate-800 rounded-lg hover:bg-slate-50 transition-colors z-50 focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation"
          >
            <div className="w-6 h-5 flex flex-col justify-between overflow-hidden">
              <span
                className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 transform origin-left ${
                  isOpen ? "rotate-45 translate-x-px" : ""
                }`}
              ></span>
              <span
                className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 ${
                  isOpen ? "translate-x-full opacity-0" : "opacity-100"
                }`}
              ></span>
              <span
                className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 transform origin-left ${
                  isOpen ? "-rotate-45 translate-x-px" : ""
                }`}
              ></span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile/Tablet Navigation Overlay */}
      <div
        className={`lg:hidden fixed inset-0 bg-white z-40 transition-all duration-300 ease-in-out ${
          isOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
        style={{ top: "64px" }}
      >
        <div className="h-full overflow-y-auto px-4 py-6 sm:px-8 border-t border-gray-100">
          <div className="space-y-4">
            {navStructure.map((item, idx) => (
              <div
                key={item.label}
                className={`transform transition-all duration-500 delay-${
                  idx * 75
                } ${
                  isOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                }`}
              >
                <div className="border-b border-gray-50 pb-2">
                  <div className="flex items-center justify-between">
                    {item.dropdownItems ? (
                      <button
                        onClick={() => toggleMobileDropdown(item.label)}
                        className={`flex-1 flex items-center justify-between text-left text-lg font-semibold ${
                          isActive(item.path) ||
                          (item.dropdownItems &&
                            item.dropdownItems.some((i) => isActive(i.path)))
                            ? "text-teal-700"
                            : "text-slate-800"
                        }`}
                      >
                        {item.label}
                        <svg
                          className={`w-5 h-5 transition-transform duration-300 ${
                            openDropdown === item.label
                              ? "rotate-180 text-teal-700"
                              : "text-slate-400"
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </button>
                    ) : (
                      <Link
                        to={item.path}
                        className={`block w-full text-lg font-semibold ${
                          isActive(item.path)
                            ? "text-teal-700"
                            : "text-slate-800"
                        }`}
                        onClick={() => setIsOpen(false)}
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>

                  {/* Mobile Dropdown Options */}
                  {item.dropdownItems && (
                    <div
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        openDropdown === item.label
                          ? "max-h-60 mt-2 opacity-100"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="pl-4 space-y-2 py-2 ml-1">
                        {item.dropdownItems.map((dropItem) => (
                          <Link
                            key={dropItem.path}
                            to={dropItem.path}
                            className={`block text-base ${
                              isActive(dropItem.path)
                                ? "text-teal-700 font-medium"
                                : "text-slate-500 font-medium"
                            }`}
                            onClick={() => setIsOpen(false)}
                          >
                            {dropItem.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
