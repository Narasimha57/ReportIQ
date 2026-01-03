import React, { useState, useEffect, useMemo } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";

const UpcomingEventsList = () => {
  const location = useLocation();
  const queryParams = useMemo(
    () => new URLSearchParams(location.search),
    [location.search]
  );
  const initialSearch = queryParams.get("search") || "";
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [filter, setFilter] = useState("All");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/api/eventtypes`
        );
        setEvents(res.data.data || []);
      } catch (err) {
        console.error("Error fetching events:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const filteredEvents = useMemo(() => {
    let result = events;
    if (filter !== "All") {
      result = result.filter((e) => e.eventType === filter);
    }
    if (searchQuery) {
      result = result.filter(
        (e) =>
          e.companyName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          e.eventTitle?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return result;
  }, [events, filter, searchQuery]);

  const eventTypes = ["All", ...new Set(events.map((e) => e.eventType))];

  const getEventTypeColor = (type) => {
    switch (type) {
      case "Board Meeting":
        return "text-purple-600 bg-purple-50 border-purple-100";
      case "Conference":
        return "text-blue-600 bg-blue-50 border-blue-100";
      case "AGM":
        return "text-rose-600 bg-rose-50 border-rose-100";
      default:
        return "text-slate-600 bg-slate-50 border-slate-100";
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return { day: "-", month: "-", year: "-", full: "-" };
    const date = new Date(dateString);
    return {
      day: date.getDate(),
      month: date.toLocaleDateString("en-US", { month: "short" }),
      year: date.getFullYear(),
      full: date.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      }),
    };
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16">
        {/* Minimalist Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-6 border-b border-slate-200">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
              Upcoming Events
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              Calendar of corporate events and meetings.
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto mt-4 md:mt-0">
            <div className="relative w-full md:w-64">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-slate-900 transition-colors"
              />
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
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
            <div className="flex flex-wrap gap-2">
              {eventTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setFilter(type)}
                  className={`px-4 py-1.5 rounded text-sm font-semibold border transition-all ${
                    filter === type
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline List */}
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-white rounded-lg h-24 border border-slate-200 animate-pulse"
              ></div>
            ))}
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="text-center py-16 bg-white border border-slate-200 border-dashed rounded-lg">
            <h3 className="text-sm font-bold text-slate-900">
              No events found
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Check back later for updates.
            </p>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            <div className="relative border-l border-slate-200 ml-4 sm:ml-6 space-y-8 pl-8 sm:pl-10 py-2">
              {filteredEvents.map((event) => {
                const date = formatDate(event.eventDate);
                return (
                  <div key={event._id} className="relative group">
                    {/* Timeline Dot */}
                    <div className="absolute -left-[41px] sm:-left-[49px] top-6 w-4 h-4 rounded-full bg-white border-4 border-slate-200 group-hover:border-slate-900 transition-colors"></div>

                    <div className="bg-white border border-slate-200 rounded-lg p-5 hover:border-slate-400 hover:shadow-sm transition-all flex flex-col sm:flex-row gap-5 items-start">
                      {/* Date Block */}
                      <div className="flex-shrink-0 flex sm:flex-col items-center justify-center bg-slate-50 rounded border border-slate-100 min-w-[70px] p-2 text-center">
                        <span className="text-xl font-bold text-slate-900 leading-none">
                          {date.day}
                        </span>
                        <span className="text-[10px] uppercase font-bold text-slate-500 mt-1 sm:ml-0 ml-2">
                          {date.month}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${getEventTypeColor(
                              event.eventType
                            )}`}
                          >
                            {event.eventType}
                          </span>
                          <span className="text-xs font-semibold text-slate-400">
                            {date.year}
                          </span>
                        </div>

                        <h3 className="text-lg font-bold text-slate-900 mb-1 leading-tight group-hover:text-blue-600 transition-colors">
                          {event.eventTitle}
                        </h3>

                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                            {event.companyName}
                          </span>
                        </div>

                        {event.description && (
                          <p className="text-sm text-slate-600 leading-relaxed border-t border-slate-50 pt-2 mt-2">
                            {event.description}
                          </p>
                        )}
                      </div>

                      {event.companyLogo && (
                        <div className="flex-shrink-0 w-52 h-52 border border-slate-100 rounded-lg p-2 bg-slate-50 self-start sm:self-center">
                          <img
                            src={`${import.meta.env.VITE_IMG_BASE_URL}${
                              event.companyLogo
                            }`}
                            alt={event.companyName}
                            className="w-full h-full object-contain mix-blend-multiply"
                            crossOrigin="anonymous"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UpcomingEventsList;
