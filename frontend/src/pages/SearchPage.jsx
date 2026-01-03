import React, { useState, useEffect, useMemo } from "react";
import { useLocation, Link } from "react-router-dom";
import axios from "axios";
import {
  Search,
  ArrowRight,
  FileText,
  Calendar,
  TrendingUp,
  Loader2,
} from "lucide-react";

const SearchPage = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialQuery = queryParams.get("q") || queryParams.get("search") || "";

  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [results, setResults] = useState({ ipos: [], events: [], reports: [] });
  const [loading, setLoading] = useState(false);

  const fetchData = async (query) => {
    if (!query) return;
    setLoading(true);
    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL;
      const [iposRes, eventsRes, blogsRes] = await Promise.all([
        axios.get(`${baseUrl}/api/ipos`).catch(() => ({ data: { data: [] } })),
        axios
          .get(`${baseUrl}/api/eventtypes`)
          .catch(() => ({ data: { data: [] } })),
        axios.get(`${baseUrl}/blogs`).catch(() => ({ data: { data: [] } })),
      ]);

      const queryLower = query.toLowerCase();

      setResults({
        ipos: (iposRes.data.data || []).filter((i) =>
          i.companyName?.toLowerCase().includes(queryLower)
        ),
        events: (eventsRes.data.data || []).filter(
          (e) =>
            e.eventTitle?.toLowerCase().includes(queryLower) ||
            e.companyName?.toLowerCase()?.includes(queryLower)
        ),
        reports: (blogsRes.data.data || []).filter(
          (b) =>
            b.title?.toLowerCase().includes(queryLower) ||
            b.description?.toLowerCase()?.includes(queryLower)
        ),
      });
    } catch (err) {
      console.error("Global search fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(initialQuery);
  }, [initialQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchData(searchTerm);
  };

  const totalResults =
    results.ipos.length + results.events.length + results.reports.length;

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16 xl:px-20">
        {/* Search Header */}
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-slate-900 mb-6">
            Search Results
          </h1>
          <form onSubmit={handleSearchSubmit} className="max-w-2xl relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search for IPOs, reports, or events..."
              className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-lg"
            />
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={24}
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-slate-900 text-white px-6 py-2 rounded-xl font-bold hover:bg-black transition-colors"
            >
              Search
            </button>
          </form>
          {!loading && (
            <p className="mt-4 text-slate-500 font-medium">
              Found {totalResults} {totalResults === 1 ? "result" : "results"}{" "}
              for "{searchTerm}"
            </p>
          )}
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="animate-spin text-blue-600 mb-4" size={48} />
            <p className="text-slate-500 font-bold">Scanning the database...</p>
          </div>
        ) : totalResults === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-100 shadow-sm max-w-2xl mx-auto">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="text-slate-300" size={40} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              No results found
            </h2>
            <p className="text-slate-500">
              We couldn't find anything matching your search. Try adjusting your
              keywords or category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* IPO Results */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="text-teal-600" size={20} />
                <h2 className="text-xl font-bold text-slate-900 uppercase tracking-wider text-sm">
                  IPOs ({results.ipos.length})
                </h2>
              </div>
              {results.ipos.length > 0 ? (
                results.ipos.map((ipo) => (
                  <Link
                    to="/ipo"
                    key={ipo._id}
                    className="block group bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:border-teal-400 transition-all"
                  >
                    <h3 className="font-bold text-slate-900 group-hover:text-teal-700">
                      {ipo.companyName}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      {ipo.category} IPO • {ipo.type.replace("IPO-", "")}
                    </p>
                    <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between">
                      <span className="text-[10px] font-bold text-teal-600 bg-teal-50 px-2 py-1 rounded">
                        VIEW DASHBOARD
                      </span>
                      <ArrowRight size={14} className="text-slate-300" />
                    </div>
                  </Link>
                ))
              ) : (
                <p className="text-sm text-slate-400 italic">
                  No matching IPOs
                </p>
              )}
            </div>

            {/* Event Results */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="text-purple-600" size={20} />
                <h2 className="text-xl font-bold text-slate-900 uppercase tracking-wider text-sm">
                  Upcoming Events ({results.events.length})
                </h2>
              </div>
              {results.events.length > 0 ? (
                results.events.map((event) => (
                  <Link
                    to="/upcoming-events-list"
                    key={event._id}
                    className="block group bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:border-purple-400 transition-all"
                  >
                    <h3 className="font-bold text-slate-900 group-hover:text-purple-700">
                      {event.eventTitle}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      {event.companyName} • {event.eventType}
                    </p>
                    <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between">
                      <span className="text-[10px] font-bold text-purple-600 bg-purple-50 px-2 py-1 rounded">
                        BROWSE CALENDAR
                      </span>
                      <ArrowRight size={14} className="text-slate-300" />
                    </div>
                  </Link>
                ))
              ) : (
                <p className="text-sm text-slate-400 italic">
                  No matching events
                </p>
              )}
            </div>

            {/* Report Results */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="text-blue-600" size={20} />
                <h2 className="text-xl font-bold text-slate-900 uppercase tracking-wider text-sm">
                  Reports & Outcomes ({results.reports.length})
                </h2>
              </div>
              {results.reports.length > 0 ? (
                results.reports.map((report) => (
                  <Link
                    to={
                      report.type === "financial"
                        ? "/financial-reports"
                        : report.type === "company"
                        ? "/company-outcomes"
                        : "/board-meeting-outcomes"
                    }
                    key={report._id}
                    className="block group bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:border-blue-400 transition-all"
                  >
                    <h3 className="font-bold text-slate-900 group-hover:text-blue-700">
                      {report.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                      {report.description}
                    </p>
                    <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between">
                      <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">
                        OPEN REPORT
                      </span>
                      <ArrowRight size={14} className="text-slate-300" />
                    </div>
                  </Link>
                ))
              ) : (
                <p className="text-sm text-slate-400 italic">
                  No matching reports
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
