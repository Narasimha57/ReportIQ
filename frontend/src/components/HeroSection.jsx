import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function HeroSection() {
  const navigate = useNavigate();
  const [recentUpload, setRecentUpload] = useState(null);
  const [loading, setLoading] = useState(true);

  const avatars = [
    { initials: "RV", bg: "bg-indigo-500" },
    { initials: "AJ", bg: "bg-teal-500" },
    { initials: "NG", bg: "bg-rose-500" },
    { initials: "GR", bg: "bg-amber-500" },
  ];

  useEffect(() => {
    const fetchRecentUploads = async () => {
      try {
        const baseUrl = import.meta.env.VITE_API_BASE_URL;

        const [iposRes, eventsRes, reportsRes] = await Promise.all([
          axios
            .get(`${baseUrl}/api/ipos`)
            .catch(() => ({ data: { data: [] } })),
          axios
            .get(`${baseUrl}/api/eventtypes`)
            .catch(() => ({ data: { data: [] } })),
          axios
            .get(`${baseUrl}/blogs?type=financial`)
            .catch(() => ({ data: { data: [] } })),
        ]);

        const allUploads = [
          ...(iposRes.data.data || []).map((item) => ({
            ...item,
            uploadType: "IPO Notification",
            displayName: item.companyName,
            description: `${item.category} IPO - ${item.type?.replace(
              "IPO-",
              ""
            )}`,
            path: "/ipo",
            date: item.createdAt,
          })),
          ...(eventsRes.data.data || []).map((item) => ({
            ...item,
            uploadType: "Upcoming Event",
            displayName: item.companyName || item.eventName,
            description: item.eventType || "Corporate Event",
            path: "/upcoming-events-list",
            date: item.createdAt,
          })),
          ...(reportsRes.data.data || []).map((item) => ({
            ...item,
            uploadType: "Financial Report",
            displayName: item.title,
            description: item.description || "Annual Financial Report",
            logo: item.logoUrl,
            path: "/financial-reports",
            date: item.date || item.createdAt,
          })),
        ];

        if (allUploads.length > 0) {
          const sorted = allUploads.sort(
            (a, b) =>
              new Date(b.createdAt || b.date || 0) -
              new Date(a.createdAt || a.date || 0)
          );
          setRecentUpload(sorted[0]);
        }
      } catch (err) {
        console.error("Error fetching recent uploads:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchRecentUploads();
  }, []);

  const handleReadClick = () => {
    if (recentUpload?.path) {
      navigate(recentUpload.path);
    }
  };

  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center bg-white pt-24 pb-16 sm:pt-32 lg:pt-40">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-16 xl:px-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-20">
          {/* Left Content */}
          <div className="flex-1 w-full max-w-2xl text-center lg:text-left">
            <h1 className="text-4xl sm:text-3xl md:text-6xl lg:text-6xl font-bold tracking-tight text-black leading-[1.15] mb-8">
              Reports made simple
              <br />
              Decisions made smarter.
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0 font-normal">
              A professional network for discovering{" "}
              <span className="text-slate-900 font-semibold underline decoration-teal-400 decoration-2 underline-offset-4">
                financial insights
              </span>
              , analyzing IPOs, and staying ahead of market trends.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5">
              <button
                className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white font-semibold text-lg hover:bg-black transition-all duration-300 shadow-xl shadow-slate-200 active:scale-95"
                onClick={() => navigate("/ipo")}
              >
                Start Exploring
              </button>
              <button
                className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 font-semibold text-lg border border-slate-200 hover:border-slate-400 transition-all duration-300 active:scale-95"
                onClick={() => navigate("/financial-reports")}
              >
                View Reports
              </button>
            </div>
          </div>

          {/* Right Content - Visuals */}
          <div className="flex-1 w-full max-w-md lg:max-w-lg flex flex-col gap-6">
            {/* Featured Widget Card */}
            <div className="bg-white rounded-xl shadow-2xl border border-slate-100 overflow-hidden relative group">
              {/* Decorative Header */}
              <div className="h-2 bg-gradient-to-r from-teal-500 to-blue-600"></div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6">
                  <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                    Live Update
                  </span>
                  <svg
                    className="w-5 h-5 text-slate-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"
                    />
                  </svg>
                </div>

                {loading ? (
                  <div className="space-y-4 animate-pulse">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 bg-slate-100 rounded-lg"></div>
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-slate-100 rounded w-3/4"></div>
                        <div className="h-3 bg-slate-100 rounded w-1/2"></div>
                      </div>
                    </div>
                    <div className="h-20 bg-slate-50 rounded-lg"></div>
                  </div>
                ) : recentUpload ? (
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      {recentUpload.logo ? (
                        <div className="w-14 h-14 rounded-lg border border-slate-100 p-2 shadow-sm bg-white flex-shrink-0 flex items-center justify-center">
                          <img
                            src={`${import.meta.env.VITE_IMG_BASE_URL}${
                              recentUpload.logo
                            }`}
                            alt="Logo"
                            className="w-full h-full object-contain"
                            crossOrigin="anonymous"
                          />
                        </div>
                      ) : (
                        <div className="w-14 h-14 rounded-lg bg-teal-50 flex items-center justify-center text-teal-600 font-bold border border-teal-100">
                          {recentUpload.displayName?.charAt(0) || "N"}
                        </div>
                      )}

                      <div className="min-w-0">
                        <h3 className="text-xl font-bold text-slate-900 leading-tight mb-1 truncate">
                          {recentUpload.displayName}
                        </h3>
                        <p className="text-sm text-teal-600 font-medium">
                          {recentUpload.uploadType}
                        </p>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-4 border border-slate-100">
                      <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                        {recentUpload.description}
                      </p>
                    </div>

                    <button
                      onClick={handleReadClick}
                      className="w-full py-3.5 rounded-lg bg-black text-white font-semibold text-sm hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
                    >
                      Read Full Report
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                      </svg>
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-6 text-slate-400 text-sm">
                    No recent updates available.
                  </div>
                )}
              </div>
            </div>

            {/* Active Members Metric */}
            <div className="flex items-center justify-between bg-white rounded-xl shadow-lg border border-slate-100 p-4 w-full max-w-[320px] self-end mx-auto lg:mx-0">
              <div className="flex -space-x-2">
                {avatars.map((avatar, idx) => (
                  <div
                    key={idx}
                    className={`w-8 h-8 rounded-full ${avatar.bg} border-2 border-white flex items-center justify-center text-white text-[10px] font-bold`}
                  >
                    {avatar.initials}
                  </div>
                ))}
                <div className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-slate-600 text-[10px] font-bold">
                  +2k
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-400 font-semibold uppercase">
                  Community
                </p>
                <p className="text-sm font-bold text-slate-900">
                  Active Members
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
