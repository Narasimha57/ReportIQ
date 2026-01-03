import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Search, ChevronDown, Menu, X } from "lucide-react";
import axios from "axios";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchCategory, setSearchCategory] = useState("All");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [liveResults, setLiveResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const searchRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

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

  // Live Search Logic
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (searchTerm.trim().length > 1 && isSearchFocused) {
        setIsSearching(true);
        try {
          const baseUrl = import.meta.env.VITE_API_BASE_URL;
          const [ipos, events, blogs] = await Promise.all([
            axios
              .get(`${baseUrl}/api/ipos`)
              .catch(() => ({ data: { data: [] } })),
            axios
              .get(`${baseUrl}/api/eventtypes`)
              .catch(() => ({ data: { data: [] } })),
            axios.get(`${baseUrl}/blogs`).catch(() => ({ data: { data: [] } })),
          ]);

          const combined = [
            ...(ipos.data.data || []).map((i) => ({
              ...i,
              type: "IPO",
              title: i.companyName,
              path: "/ipo",
            })),
            ...(events.data.data || []).map((e) => ({
              ...e,
              type: "Event",
              title: e.eventTitle,
              path: "/upcoming-events-list",
            })),
            ...(blogs.data.data || []).map((b) => ({
              ...b,
              type: "Report",
              title: b.title,
              path:
                b.type === "financial"
                  ? "/financial-reports"
                  : b.type === "company"
                  ? "/company-outcomes"
                  : "/board-meeting-outcomes",
            })),
          ]
            .filter((item) =>
              item.title?.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .slice(0, 6);

          setLiveResults(combined);
        } catch (err) {
          console.error("Live search error:", err);
        } finally {
          setIsSearching(false);
        }
      } else {
        setLiveResults([]);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm, isSearchFocused]);

  // Close search results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    if (searchCategory === "All") {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
    } else {
      const categoryPaths = {
        IPOs: "/ipo",
        Meetings: "/board-meeting-outcomes",
        Reports: "/financial-reports",
        News: "/upcoming-events-list",
      };
      const path = categoryPaths[searchCategory] || "/search";
      navigate(`${path}?search=${encodeURIComponent(searchTerm)}`);
    }

    setSearchTerm("");
    setIsSearchFocused(false);
    setIsOpen(false);
  };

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
          <Link to="/" className="flex items-center gap-1.0 group z-50">
            <div className="relative flex-shrink-0">
              <img
                src="/Report_IQ_Logo.png"
                alt="ReportIQ Logo"
                className="relative w-11 h-11 sm:w-12 sm:h-12 md:w-18 md:h-22 object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-slate-900 leading-none">
                ReportIQ
              </span>
              {/* Added gap as requested */}
              <span className="hidden sm:block text-[9px] sm:text-[11px] md:text-sm text-slate-500 font-medium tracking-wide mt-1 sm:mt-1.5">
                Clear data, Better decisions.
              </span>
            </div>
          </Link>

          {/* Search Bar - Desktop */}
          <div
            className="hidden lg:flex flex-1 max-w-md mx-8 relative"
            ref={searchRef}
          >
            <form
              onSubmit={handleSearch}
              className={`flex w-full items-center bg-slate-50 border rounded-full px-4 py-1.5 transition-all ${
                isSearchFocused
                  ? "border-blue-500 ring-2 ring-blue-50 shadom-sm"
                  : "border-slate-200"
              }`}
            >
              <select
                value={searchCategory}
                onChange={(e) => setSearchCategory(e.target.value)}
                className="bg-transparent text-xs font-bold text-slate-500 outline-none border-r border-slate-200 pr-2 mr-2 cursor-pointer hover:text-slate-700"
              >
                <option>All</option>
                <option>IPOs</option>
                <option>Meetings</option>
                <option>Reports</option>
                <option>News</option>
              </select>
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                className="flex-1 bg-transparent text-sm outline-none text-slate-700"
              />
              <button
                type="submit"
                className="text-slate-400 hover:text-blue-600 transition-colors"
              >
                <Search size={18} />
              </button>
            </form>

            {/* Live Results Dropdown */}
            {isSearchFocused &&
              (searchTerm.length > 1 || liveResults.length > 0) && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-50">
                  {isSearching ? (
                    <div className="p-4 text-center text-xs text-slate-500">
                      Searching...
                    </div>
                  ) : liveResults.length > 0 ? (
                    <div className="py-2">
                      {liveResults.map((result, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            navigate(
                              `${result.path}?search=${encodeURIComponent(
                                result.title
                              )}`
                            );
                            setIsSearchFocused(false);
                            setSearchTerm("");
                          }}
                          className="w-full flex items-center gap-3 px-4 py-2 hover:bg-slate-50 text-left transition-colors"
                        >
                          <div className="w-8 h-8 rounded bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 text-[10px] font-bold">
                            {result.type[0]}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-slate-900 truncate">
                              {result.title}
                            </p>
                            <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">
                              {result.type}
                            </p>
                          </div>
                        </button>
                      ))}
                      <button
                        onClick={handleSearch}
                        className="w-full p-3 bg-slate-50 text-center text-xs font-bold text-blue-600 border-t border-slate-100 hover:bg-slate-100"
                      >
                        See all results for "{searchTerm}"
                      </button>
                    </div>
                  ) : searchTerm.length > 1 ? (
                    <div className="p-4 text-center text-xs text-slate-500 italic">
                      No quick matches found
                    </div>
                  ) : null}
                </div>
              )}
          </div>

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
          <div className="mb-6">
            <form onSubmit={handleSearch} className="relative">
              <div className="flex flex-col gap-3">
                <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5">
                  <input
                    type="text"
                    placeholder="Search reports, news, IPOs..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-transparent flex-1 text-base text-slate-900 outline-none"
                  />
                  <svg
                    className="w-5 h-5 text-slate-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                  {["All", "IPOs", "Reports", "News"].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSearchCategory(cat)}
                      className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                        searchCategory === cat
                          ? "bg-teal-600 text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-slate-900 text-white font-semibold rounded-lg hover:bg-black transition-colors"
                >
                  Search
                </button>
              </div>
            </form>
          </div>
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
