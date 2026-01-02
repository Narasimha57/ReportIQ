import React, { useMemo, useState, useEffect } from "react";
import axios from "axios";

export default function IpoPage() {
  const [view, setView] = useState("IPO-ongoing");
  const [ipos, setIpos] = useState([]);
  const [loading, setLoading] = useState(true);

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
    const filtered = ipos.filter((d) => d.type === view);
    return {
      mainline: filtered.filter((d) => d.category === "Mainline"),
      sme: filtered.filter((d) => d.category === "SME"),
    };
  }, [view, ipos]);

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
                        <button className="text-xs font-bold text-slate-900 bg-white border border-slate-200 px-3 py-1.5 rounded hover:bg-black hover:text-white transition-colors">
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

          <div className="flex p-1 bg-white border border-slate-200 rounded-lg">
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
    </div>
  );
}
