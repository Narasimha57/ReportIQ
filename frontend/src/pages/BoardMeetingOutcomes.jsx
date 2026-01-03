import React, { useState, useEffect, useMemo } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";

const BoardMeetingOutcomes = () => {
  const location = useLocation();
  const queryParams = useMemo(
    () => new URLSearchParams(location.search),
    [location.search]
  );
  const initialSearch = queryParams.get("search") || "";
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedReport, setSelectedReport] = useState(null);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/blogs?type=board-meeting`
        );
        setReports(res.data.data || []);
      } catch (err) {
        console.error("Error fetching board meeting outcomes:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  const filteredReports = reports.filter(
    (report) =>
      report.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16">
        {/* Minimalist Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-6 border-b border-slate-200">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
              Board Meetings
            </h1>
            <p className="text-slate-500 text-sm mt-1 max-w-xl">
              Official outcomes, resolutions, and key decisions.
            </p>
          </div>

          <div className="w-full md:w-80 relative group">
            <input
              type="text"
              placeholder="Search meetings..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900 transition-all"
            />
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-slate-900 transition-colors"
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
        </div>

        {/* Dense Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-44 bg-white rounded-lg border border-slate-200 animate-pulse"
              ></div>
            ))}
          </div>
        ) : filteredReports.length === 0 ? (
          <div className="text-center py-16 bg-white border border-slate-200 border-dashed rounded-lg">
            <h3 className="text-sm font-bold text-slate-900">
              No meetings found
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Try checking back later.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredReports.map((report) => (
              <div
                key={report._id}
                onClick={() => setSelectedReport(report)}
                className="group bg-white rounded-lg border border-slate-200 p-4 hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer flex flex-col h-full relative"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {report.logoUrl && (
                      <div className="w-12 h-12 flex-shrink-0 bg-slate-50 rounded-lg p-1.5 border border-slate-100">
                        <img
                          src={`${import.meta.env.VITE_IMG_BASE_URL}${
                            report.logoUrl
                          }`}
                          className="w-full h-full object-contain"
                          alt={report.title}
                          crossOrigin="anonymous"
                        />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors truncate">
                        {report.title}
                      </h3>
                      <p className="text-[10px] text-slate-500 font-medium mt-0.5">
                        {new Date(report.date).toLocaleDateString("en-US", {
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                    RESOLUTION
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 mb-2 line-clamp-2 min-h-[2.5em] group-hover:text-blue-700 transition-colors">
                  {report.title}
                </h3>

                <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 mb-3 flex-1">
                  {report.description}
                </p>

                <div className="flex items-center pt-3 border-t border-slate-50">
                  <span className="text-xs font-semibold text-slate-700 group-hover:underline decoration-blue-300 underline-offset-2">
                    View details
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Minimalist Modal */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center sm:p-4">
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={() => setSelectedReport(null)}
          ></div>
          <div className="relative bg-white w-full h-full sm:h-[90vh] sm:max-w-4xl sm:rounded-xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white">
              <div className="flex items-center gap-3">
                <svg
                  className="w-5 h-5 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
                <h2 className="text-sm font-bold text-slate-900 truncate max-w-sm">
                  {selectedReport.title}
                </h2>
              </div>
              <div className="hidden md:block px-4 py-1 bg-slate-50 rounded border border-slate-100">
                <p className="text-[10px] font-medium text-slate-500">
                  {new Date(selectedReport.date).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </div>
              <button
                onClick={() => setSelectedReport(null)}
                className="w-8 h-8 rounded hover:bg-slate-100 flex items-center justify-center transition-colors text-slate-500"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 md:p-10 bg-slate-50/50">
              <div className="bg-white p-8 md:p-10 rounded-xl shadow-sm border border-slate-200 min-h-full">
                <div
                  className="prose prose-sm prose-slate max-w-none prose-blue"
                  dangerouslySetInnerHTML={{ __html: selectedReport.content }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BoardMeetingOutcomes;
