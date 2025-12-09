import React, { useMemo, useState, useEffect } from "react";
import axios from "axios";

export default function IpoPage() {
  const [view, setView] = useState("IPO-ongoing"); // Default to ongoing
  const [expanded, setExpanded] = useState(null); // For View More toggle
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

  // Filter IPOs based on view and category
  const { mainline, sme } = useMemo(() => {
    // Backend types: "IPO-ongoing", "IPO-upcoming", "IPO-closed"
    // View state should match these or be mapped.

    const filtered = ipos.filter((d) => d.type === view);
    return {
      mainline: filtered.filter((d) => d.category === "Mainline"),
      sme: filtered.filter((d) => d.category === "SME"),
    };
  }, [view, ipos]);

  const rowCount = Math.max(mainline.length, sme.length);

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="mx-auto max-w-4xl p-4 space-y-4">
      <h2 className="text-xl font-semibold text-center">IPO Dashboard</h2>

      {/* Dropdown */}
      <div className="flex items-center justify-center gap-3">
        <label className="text-sm text-gray-700">Select View:</label>
        <select
          value={view}
          onChange={(e) => setView(e.target.value)}
          className="rounded-lg border px-3 py-2 text-sm"
        >
          <option value="IPO-ongoing">Current IPO</option>
          <option value="IPO-upcoming">Upcoming IPO</option>
          <option value="IPO-closed">Past IPO</option>
        </select>
      </div>

      {/* Divider line */}
      <div className="my-4 border-t border-gray-300" />

      {/* Centered table with headings */}
      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="min-w-full text-sm text-center">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 font-medium text-gray-700 w-1/2">
                Mainline
              </th>
              <th className="px-4 py-3 font-medium text-gray-700 w-1/2">SME</th>
            </tr>
            <tr className="text-gray-500">
              <th className="px-4 pb-3 font-normal">
                <div className="grid grid-cols-4 gap-2">
                  <span>Company</span>
                  <span>Open</span>
                  <span>Close</span>
                  <span>Action</span>
                </div>
              </th>
              <th className="px-4 pb-3 font-normal">
                <div className="grid grid-cols-4 gap-2">
                  <span>Company</span>
                  <span>Open</span>
                  <span>Close</span>
                  <span>Action</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={2} className="px-4 py-6 text-center text-gray-500">
                  Loading...
                </td>
              </tr>
            ) : rowCount === 0 ? (
              <tr>
                <td className="px-4 py-6 text-center text-gray-500" colSpan={2}>
                  No records found.
                </td>
              </tr>
            ) : (
              Array.from({ length: rowCount }).map((_, i) => {
                const l = mainline[i];
                const r = sme[i];
                return (
                  <tr key={i} className="border-t">
                    <td className="px-4 py-3 align-top">
                      {l ? (
                        <div className="grid grid-cols-4 gap-2 items-center">
                          <span className="font-medium text-gray-800">
                            {l.companyName}
                          </span>
                          <span>{formatDate(l.openDate)}</span>
                          <span>{formatDate(l.closeDate)}</span>
                          {l.action ? (
                            <button
                              className="text-blue-600 text-xs underline"
                              onClick={() =>
                                setExpanded(expanded === l._id ? null : l._id)
                              }
                            >
                              {l.action}
                            </button>
                          ) : (
                            <span className="text-gray-400 text-xs">-</span>
                          )}
                        </div>
                      ) : (
                        <span className="text-gray-300">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 align-top">
                      {r ? (
                        <div className="grid grid-cols-4 gap-2 items-center">
                          <span className="font-medium text-gray-800">
                            {r.companyName}
                          </span>
                          <span>{formatDate(r.openDate)}</span>
                          <span>{formatDate(r.closeDate)}</span>
                          {r.action ? (
                            <button
                              className="text-blue-600 text-xs underline"
                              onClick={() =>
                                setExpanded(expanded === r._id ? null : r._id)
                              }
                            >
                              {r.action}
                            </button>
                          ) : (
                            <span className="text-gray-400 text-xs">-</span>
                          )}
                        </div>
                      ) : (
                        <span className="text-gray-300">—</span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
