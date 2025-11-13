import React, { useState } from 'react';

const FinancialReport = () => {
  // 1. State for search input
  const [searchQuery, setSearchQuery] = useState('');

  // 2. State for storing report selected by user for fullscreen view
  const [selectedReport, setSelectedReport] = useState(null);

  // 3. Sample data (list of reports)
  const reports = [
    {
      id: 1,
      title: 'Q4 2024 Financial Report',
      company: 'Tech Corp',
      logo: 'https://via.placeholder.com/80/0891b2/ffffff?text=TC',
      date: 'Oct 2024',
      summary: 'Strong quarterly performance with 23% revenue growth',
      // content is HTML string with detailed report info
      content: `
        <h2>Overview</h2>
        <p>Finance Solutions delivered solid third-quarter results despite challenging market conditions, demonstrating the resilience of our diversified business model and the strength of our client relationships.</p>
        
        <h2>Q3 Financial Results</h2>
        <ul>
          <li>Revenue: $1.2 billion (↑8% YoY)</li>
          <li>Net Income: $180 million (↑5% YoY)</li>
          <li>Assets Under Management: $45 billion (↑12% YoY)</li>
          <li>Return on Equity: 15.2%</li>
        </ul>
        
        <h2>Business Segment Performance</h2>
        <p>Our wealth management division grew AUM by 15% while maintaining strong client satisfaction scores. The institutional services segment secured 25 new enterprise clients, expanding our market presence significantly.</p>
        
        <h2>Digital Transformation</h2>
        <p>Successfully launched our new mobile banking platform, achieving 500,000 downloads in the first month. Digital transactions now represent 65% of all customer interactions, up from 52% last year.</p>
        
        <h2>Risk Management</h2>
        <p>Maintained strong capital ratios with Tier 1 capital at 12.5%, well above regulatory requirements. Credit quality remained excellent with NPL ratio at 0.8%.</p>
      `
    },
    {
      id: 2,
      title: 'Annual Report 2024',
      company: 'Global Industries',
      logo: 'https://via.placeholder.com/80/059669/ffffff?text=GI',
      date: 'Dec 2024',
      summary: 'Year of transformation and sustainable growth',
      content: `
        <h2>Overview</h2>
        <p>Finance Solutions delivered solid third-quarter results despite challenging market conditions, demonstrating the resilience of our diversified business model and the strength of our client relationships.</p>
        
        <h2>Q3 Financial Results</h2>
        <ul>
          <li>Revenue: $1.2 billion (↑8% YoY)</li>
          <li>Net Income: $180 million (↑5% YoY)</li>
          <li>Assets Under Management: $45 billion (↑12% YoY)</li>
          <li>Return on Equity: 15.2%</li>
        </ul>
        
        <h2>Business Segment Performance</h2>
        <p>Our wealth management division grew AUM by 15% while maintaining strong client satisfaction scores. The institutional services segment secured 25 new enterprise clients, expanding our market presence significantly.</p>
        
        <h2>Digital Transformation</h2>
        <p>Successfully launched our new mobile banking platform, achieving 500,000 downloads in the first month. Digital transactions now represent 65% of all customer interactions, up from 52% last year.</p>
        
        <h2>Risk Management</h2>
        <p>Maintained strong capital ratios with Tier 1 capital at 12.5%, well above regulatory requirements. Credit quality remained excellent with NPL ratio at 0.8%.</p>
      `
    },
    // Additional reports can be added here
  ];

  // 4. Filters reports based on search text (case-insensitive)
  const filteredReports = reports.filter(report =>
    report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    report.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    report.summary.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 5. Opens modal by setting selected report
  const openFullScreen = (report) => {
    setSelectedReport(report);
  };

  // 6. Closes modal by clearing selected report
  const closeFullScreen = () => {
    setSelectedReport(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Search Input */}
      <div className="bg-white border-b border-gray-200">
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-4 py-8">

          <input
            type="text"
            placeholder="Search financial reports by company, title, or keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 pl-12 pr-4 text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
          />
          {/* Show number of found reports */}
          {searchQuery && (
            <p className="mt-2 text-sm text-gray-600">
              Found {filteredReports.length} report{filteredReports.length !== 1 ? 's' : ''}
            </p>
          )}
        </div>
      </div>

      {/* Report Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Financial Reports</h1>
        
        {filteredReports.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No reports found. Try adjusting your search criteria.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReports.map((report) => (
              <div
                key={report.id}
                className="bg-white rounded-lg shadow-md hover:shadow-xl cursor-pointer p-6 transition"
              >
                <div className="flex items-start gap-4 mb-4">
                  <img src={report.logo} alt={`${report.company} logo`} className="w-16 h-16 rounded-lg object-cover" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{report.title}</h3>
                    <p className="text-sm text-gray-600">{report.company}</p>
                    <p className="text-xs text-gray-500 mt-1">{report.date}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-700 mb-4">{report.summary}</p>
                <button
                  onClick={() => openFullScreen(report)}
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white font-medium py-2 rounded-lg flex items-center justify-center gap-2"
                >
                  Read More
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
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
                <img src={selectedReport.logo} alt={`${selectedReport.company} logo`} className="w-16 h-16 rounded-lg object-cover" />
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-1">{selectedReport.title}</h2>
                  <p className="text-gray-600">{selectedReport.company}</p>
                  <p className="text-sm text-gray-500 mt-1">{selectedReport.date}</p>
                </div>
              </div>
              <button onClick={closeFullScreen} className="ml-4 text-gray-400 hover:text-gray-600" aria-label="Close">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-6 prose max-w-none" dangerouslySetInnerHTML={{ __html: selectedReport.content }} />

            {/* Modal Footer */}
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
