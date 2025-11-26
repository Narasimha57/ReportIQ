import React, { useState, useEffect } from "react";
import axios from "axios";

const FinancialReport = () => {
  // 1. State for backend reports
  const [reports, setReports] = useState([]);

  // 2. State for search input
  const [searchQuery, setSearchQuery] = useState("");

  // 3. State to show full screen modal
  const [selectedReport, setSelectedReport] = useState(null);

  // 4. Fetch reports from backend on page load
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/blog/financial")
      .then((res) => setReports(res.data))
      .catch((err) => console.log(err));
  }, []);

  // 5. Filter reports via search
  const filteredReports = reports.filter((report) =>
    report.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 6. Open modal
  const openFullScreen = (report) => setSelectedReport(report);

  // 7. Close modal
  const closeFullScreen = () => setSelectedReport(null);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Input */}
      <div className="bg-white border-b border-gray-200">
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-4 py-8">
          <input
            type="text"
            placeholder="Search financial reports..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 pl-12 pr-4 text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
          />

          {searchQuery && (
            <p className="mt-2 text-sm text-gray-600">
              Found {filteredReports.length} report
              {filteredReports.length !== 1 ? "s" : ""}
            </p>
          )}
        </div>
      </div>

      {/* Reports Grid */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Financial Reports
        </h1>

        {filteredReports.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No financial reports available
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReports.map((report) => (
              <div
                key={report._id}
                className="bg-white rounded-lg shadow-md hover:shadow-xl cursor-pointer p-6 transition"
              >
                <div className="flex items-start gap-4 mb-4">
                  {/* Backend Image */}
                  <img
                    src={`http://localhost:5000${report.logoUrl}`}
                    alt={report.title}
                    className="w-16 h-16 rounded-lg object-cover"
                  />

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {report.title}
                    </h3>

                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(report.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-gray-700 mb-4">
                  {report.description.substring(0, 100)}...
                </p>

                <button
                  onClick={() => openFullScreen(report)}
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white font-medium py-2 rounded-lg flex items-center justify-center gap-2"
                >
                  Read More
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Full Screen Modal */}
      {selectedReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="flex items-start justify-between p-6 border-b border-gray-200">
              <div className="flex items-start gap-4 flex-1">
                <img
                  src={`http://localhost:5000${selectedReport.logoUrl}`}
                  alt={selectedReport.title}
                  className="w-16 h-16 rounded-lg object-cover"
                />

                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-1">
                    {selectedReport.title}
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    {new Date(selectedReport.date).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <button
                onClick={closeFullScreen}
                className="ml-4 text-gray-400 hover:text-gray-600"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Content */}
            <div
              className="flex-1 overflow-y-auto p-6 prose max-w-none"
              dangerouslySetInnerHTML={{ __html: selectedReport.content }}
            />

            {/* Footer */}
            <div className="border-t border-gray-200 p-6 bg-gray-50">
              <button
                onClick={closeFullScreen}
                className="w-full sm:w-auto bg-gray-600 hover:bg-gray-700 text-white font-medium py-2 px-6 rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FinancialReport;
