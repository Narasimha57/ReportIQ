import React, { useMemo, useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";

export default function IpoPage() {
  const [view, setView] = useState("IPO-ongoing");
  const [ipos, setIpos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDesc, setSelectedDesc] = useState(null);
  const location = useLocation();

  const queryParams = useMemo(
    () => new URLSearchParams(location.search),
    [location.search]
  );
  const initialSearch = queryParams.get("search") || "";
  const [searchTerm, setSearchTerm] = useState(initialSearch);

  useEffect(() => {
    const fetchIpos = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/api/ipos`
        );
        setIpos(res.data.data || []);
      } catch (err) {
        console.error("Error fetching IPOs:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchIpos();
  }, []);

  const { mainline, sme } = useMemo(() => {
    const filteredBySearch = ipos.filter(
      (d) =>
        !searchTerm ||
        d.companyName?.toLowerCase().includes(searchTerm.toLowerCase())
    );
    const filteredByType = filteredBySearch.filter((d) => d.type === view);

    return {
      mainline: filteredByType.filter((d) => d.category === "Mainline"),
      sme: filteredByType.filter((d) => d.category === "SME"),
    };
  }, [view, ipos, searchTerm]);

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const tabs = [
    { id: "IPO-ongoing", label: "Ongoing" },
    { id: "IPO-upcoming", label: "Upcoming" },
    { id: "IPO-closed", label: "Closed" },
  ];

  const IPOTable = ({ data, title }) => (
    <div className="mb-10">
      <div className="flex items-center gap-3 mb-4">
        <h2 className="text-xl font-bold text-slate-900">{title}</h2>
        <span className="text-xs font-semibold bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full border border-slate-200">
          {data.length}
        </span>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase text-xs tracking-wider">
              <tr>
                <th className="px-6 py-4">Company</th>
                <th className="px-6 py-4">Open</th>
                <th className="px-6 py-4">Close</th>
                <th className="px-6 py-4">Price Range</th>
                <th className="px-6 py-4">Lot Size</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.length > 0 ? (
                data.map((ipo) => (
                  <tr
                    key={ipo._id}
                    className="hover:bg-slate-50 transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900">
                        {ipo.companyName}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {ipo.category} IPO
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-600">
                      {formatDate(ipo.openDate)}
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-600">
                      {formatDate(ipo.closeDate)}
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-900">
                      {ipo.priceRange || "N/A"}
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-600">
                      {ipo.lotSize || "-"}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {ipo.action ? (
                        <button
                          onClick={() => setSelectedDesc(ipo)}
                          className="text-xs font-bold text-slate-900 bg-white border border-slate-200 px-3 py-1.5 rounded hover:bg-black hover:text-white transition-colors"
                        >
                          {ipo.action}
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400 font-medium">
                          No Action
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="px-6 py-8 text-center text-slate-400 text-sm italic"
                  >
                    No data available for this category
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16">
        {/* Minimalist Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8 pb-6 border-b border-slate-200">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
              IPO Dashboard
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              Real-time data on Mainline and SME IPOs.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            {searchTerm && (
              <div className="flex items-center gap-2 bg-teal-50 text-teal-700 px-3 py-1.5 rounded-full text-xs font-semibold border border-teal-100">
                Search: {searchTerm}
                <button
                  onClick={() => setSearchTerm("")}
                  className="hover:text-teal-900"
                >
                  <svg
                    className="w-3 h-3"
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
            )}
            <div className="flex p-1 bg-white border border-slate-200 rounded-lg shadow-sm">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setView(tab.id)}
                  className={`px-5 py-2 text-sm font-semibold rounded-md transition-all ${
                    view === tab.id
                      ? "bg-slate-900 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loading ? (
          <div className="space-y-8 animate-pulse">
            <div className="h-64 bg-white rounded-lg border border-slate-200"></div>
            <div className="h-64 bg-white rounded-lg border border-slate-200"></div>
          </div>
        ) : (
          <div>
            <IPOTable data={mainline} title="Mainline IPOs" />
            <IPOTable data={sme} title="SME IPOs" />
          </div>
        )}
      </div>
      {/* IPO Description Modal */}
      {selectedDesc && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center p-4 z-[100]">
          <div className="bg-white max-w-xl w-full rounded-2xl shadow-2xl overflow-hidden border border-slate-200 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center border-b border-slate-100 px-6 py-4 bg-slate-50/50">
              <div>
                <h2 className="text-lg font-bold text-slate-900 leading-tight">
                  {selectedDesc.companyName}
                </h2>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mt-0.5">
                  {selectedDesc.category} IPO Details
                </p>
              </div>
              <button
                onClick={() => setSelectedDesc(null)}
                className="p-1.5 hover:bg-slate-200 rounded-full transition-colors group"
              >
                <svg
                  className="w-5 h-5 text-slate-400 group-hover:text-slate-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l18 18"
                  />
                </svg>
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-3 mb-6 bg-blue-50/50 p-4 rounded-xl border border-blue-100/50">
                <div className="w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center font-bold text-xl">
                  {selectedDesc.companyName?.charAt(0)}
                </div>
                <div>
                  <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">
                    Status
                  </p>
                  <p className="text-sm font-bold text-slate-900">
                    {selectedDesc.type?.replace("IPO-", "").toUpperCase()}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  Detailed Description
                </h3>
                <div className="bg-slate-50/50 rounded-xl p-4 border border-slate-100 max-h-[40vh] overflow-y-auto custom-scrollbar">
                  <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-wrap">
                    {selectedDesc.description ||
                      "No detailed description available for this IPO."}
                  </p>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-100 flex justify-end gap-3">
              <button
                onClick={() => setSelectedDesc(null)}
                className="px-6 py-2.5 bg-slate-900 text-white rounded-xl font-bold hover:bg-black transition-all shadow-sm hover:shadow-md active:scale-95"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
