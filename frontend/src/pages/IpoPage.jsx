import React, { useMemo, useState } from "react";

export default function IpoPage() {
  const [view, setView] = useState("Current IPO");
  const [expanded, setExpanded] = useState(null); // For View More toggle

  const data = [
    {
      id: 1,
      name: "Asterix Labs",
      segment: "Mainline",
      status: "Current IPO",
      open: "2025-11-12",
      close: "2025-11-14",
      details: "Asterix Labs is engaged in pharmaceutical research and development with a strong presence in the domestic market.",
    },
    {
      id: 2,
      name: "Nimbus Cloud",
      segment: "SME",
      status: "Current IPO",
      open: "2025-11-10",
      close: "2025-11-13",
      details: "Nimbus Cloud provides cloud computing and AI-based data analytics services to SMEs across Asia.",
    },
    {
      id: 3,
      name: "VectorSoft",
      segment: "Mainline",
      status: "Upcoming IPO",
      open: "2025-11-20",
      close: "2025-11-22",
      details: "VectorSoft is a global SaaS solutions company specializing in business management tools.",
    },
    {
      id: 4,
      name: "Greenspan Foods",
      segment: "SME",
      status: "Upcoming IPO",
      open: "2025-11-25",
      close: "2025-11-27",
      details: "Greenspan Foods manufactures organic packaged goods with sustainable sourcing practices.",
    },
    {
      id: 5,
      name: "Orion Robotics",
      segment: "Mainline",
      status: "Past IPO",
      open: "2025-10-28",
      close: "2025-10-30",
      details: "Orion Robotics specializes in industrial automation and robotics for manufacturing units.",
    },
    {
      id: 6,
      name: "BlueRiver Agro",
      segment: "SME",
      status: "Past IPO",
      open: "2025-10-20",
      close: "2025-10-22",
      details: "BlueRiver Agro is a leading agri-tech company that develops irrigation and seed optimization systems.",
    },
  ];

  // Move IPOs to 'Past IPO' if their closing date has passed
  const today = new Date();
  const updatedData = data.map((ipo) => {
    const closeDate = new Date(ipo.close);
    if (closeDate < today) {
      return { ...ipo, status: "Past IPO" };
    }
    return ipo;
  });

  const { mainline, sme } = useMemo(() => {
    const filtered = updatedData.filter((d) => d.status === view);
    return {
      mainline: filtered.filter((d) => d.segment === "Mainline"),
      sme: filtered.filter((d) => d.segment === "SME"),
    };
  }, [view]);

  const rowCount = Math.max(mainline.length, sme.length);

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
          <option>Current IPO</option>
          <option>Upcoming IPO</option>
          <option>Past IPO</option>
        </select>
      </div>

      {/* Divider line */}
      <div className="my-4 border-t border-gray-300" />

      {/* Centered table with headings */}
      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="min-w-full text-sm text-center">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 font-medium text-gray-700 w-1/2">Mainline</th>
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
            {rowCount === 0 ? (
              <tr>
                <td className="px-4 py-6 text-center text-gray-500" colSpan={2}>
                  No records in {view}.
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
                          <span className="font-medium text-gray-800">{l.name}</span>
                          <span>{l.open}</span>
                          <span>{l.close}</span>
                          <button
                            className="text-blue-600 text-xs underline"
                            onClick={() => setExpanded(expanded === l.id ? null : l.id)}
                          >
                            View more
                          </button>
                        </div>
                      ) : (
                        <span className="text-gray-300">—</span>
                      )}
                      {expanded === l?.id && (
                        <p className="mt-2 text-gray-600 text-xs text-left">{l.details}</p>
                      )}
                    </td>
                    <td className="px-4 py-3 align-top">
                      {r ? (
                        <div className="grid grid-cols-4 gap-2 items-center">
                          <span className="font-medium text-gray-800">{r.name}</span>
                          <span>{r.open}</span>
                          <span>{r.close}</span>
                          <button
                            className="text-blue-600 text-xs underline"
                            onClick={() => setExpanded(expanded === r.id ? null : r.id)}
                          >
                            View more
                          </button>
                        </div>
                      ) : (
                        <span className="text-gray-300">—</span>
                      )}
                      {expanded === r?.id && (
                        <p className="mt-2 text-gray-600 text-xs text-left">{r.details}</p>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-gray-500 text-center">
        Tip: IPOs automatically move to <b>Past IPO</b> if their closing date has passed. Replace dummy data with your API results.
      </p>
    </div>
  );
}
