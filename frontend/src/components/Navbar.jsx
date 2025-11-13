import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const navStructure = [
    {
      label: "Reports",
      path: "#",
      dropdownItems: [
        { label: "Financial Reports", path: "/financial-reports" },
        { label: "Board Meeting Outcomes", path: "/board-meeting-outcomes" },
        { label: "Company Outcomes", path: "/company-outcomes" },
      ]
    },
    {
      label: "News",
      path: "#",
      dropdownItems: [
        { label: "Upcoming Events List", path: "/upcoming-events-list" },
      ]
    },
    {
      label: "IPO",
      path: "ipo",
      // dropdownItems: [
      //   { label: "Upcoming IPOs", path: "/upcoming-ipos" },
      //   { label: "Recent Listings", path: "/recent-listings" },
      //   { label: "IPO Calendar", path: "/ipo-calendar" },
      //   { label: "IPO Analysis", path: "/ipo-analysis" }
      // ]
    },
    {
      label: "Q&A",
      path: "#",
      // dropdownItems: [
      //   { label: "Ask Question", path: "/ask-question" },
      //   { label: "Browse Questions", path: "/browse-questions" },
      //   { label: "Expert Answers", path: "/expert-answers" },
      //   { label: "FAQ", path: "/faq" }
      // ]
    },
    {
      label: "About",
      path: "#",
      // dropdownItems: [
      //   { label: "About Us", path: "/about-us" },
      //   { label: "Our Team", path: "/our-team" },
      //   { label: "Contact", path: "/contact" },
      //   { label: "Careers", path: "/careers" }
      // ]
    }
  ];

  const toggleMobileDropdown = (label) => {
    setOpenDropdown(openDropdown === label ? null : label);
  };

  return (
    <header className="w-full bg-white border-b border-border sticky top-0 z-50">
      <div className="flex items-center justify-between px-4 sm:px-6 md:px-10 lg:px-20 py-4 md:py-6">
        {/* Logo and Title */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-foreground rounded-full flex items-center justify-center">
            <span className="text-background font-bold text-sm">R</span>
          </div>
          <span className="text-xl md:text-2xl font-bold tracking-tight">ReportIQ</span>
        </Link>

        {/* Hamburger Button (Mobile Only) */}
        <button
          className="md:hidden flex items-center justify-center w-8 h-8 text-foreground"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>

        {/* Desktop Navigation with Hover Dropdowns */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 relative">
          {navStructure.map((item) => (
            <div
              key={item.label}
              className="relative group"
              onMouseEnter={() => setOpenDropdown(item.label)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              {/* Top level link */}
              <Link
                to={item.path}
                className="font-medium text-sm md:text-base hover:text-teal-600 transition-colors duration-200 py-2"
              >
                {item.label}
              </Link>

              {/* Dropdown Menu */}
              {openDropdown === item.label && item.dropdownItems && (
                <div className="absolute left-0 mt-2 w-56 bg-white shadow-lg rounded-md border border-gray-200 overflow-hidden z-50">
                  {item.dropdownItems.map((dropItem) => (
                    <Link
                      key={dropItem.path}
                      to={dropItem.path}
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-teal-50 hover:text-teal-600 transition-colors duration-150"
                    >
                      {dropItem.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Mobile Navigation - Toggle Dropdowns on Click */}
      {isOpen && (
        <nav className="md:hidden flex flex-col px-4 py-4 border-t border-border bg-background max-h-[calc(100vh-80px)] overflow-y-auto">
          {navStructure.map((item) => (
            <div key={item.label} className="flex flex-col border-b border-gray-100 last:border-b-0">
              <div className="flex items-center justify-between py-3">
                <Link
                  to={item.path}
                  className="font-medium text-sm flex-1"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
                {item.dropdownItems && (
                  <button
                    onClick={() => toggleMobileDropdown(item.label)}
                    className="p-2 hover:bg-gray-100 rounded transition-colors duration-150"
                    aria-label={`Toggle ${item.label} menu`}
                  >
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${
                        openDropdown === item.label ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                )}
              </div>

              {/* Mobile Dropdown Items */}
              {openDropdown === item.label && item.dropdownItems && (
                <div className="pl-4 pb-2 space-y-1">
                  {item.dropdownItems.map((dropItem) => (
                    <Link
                      key={dropItem.path}
                      to={dropItem.path}
                      className="block py-2 text-sm text-gray-600 hover:text-teal-600 hover:bg-teal-50 px-3 rounded transition-colors duration-150"
                      onClick={() => setIsOpen(false)}
                    >
                      {dropItem.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      )}
    </header>
  );
}