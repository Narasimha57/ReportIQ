import React, { useState } from 'react';

const BoardMeetingOutcomes = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReport, setSelectedReport] = useState(null);

  // Sample data - Replace with your actual data
  const reports = [
    {
      id: 1,
      title: 'Q4 2024 Financial Report',
      company: 'Tech Corp',
      logo: 'https://via.placeholder.com/80/0891b2/ffffff?text=TC',
      date: 'Oct 2024',
      summary: 'Strong quarterly performance with 23% revenue growth',
      content: `
        <h2>Executive Summary</h2>
        <p>Tech Corp demonstrated exceptional performance in Q4 2024, achieving record-breaking revenue of $2.5 billion, representing a 23% year-over-year growth. This remarkable achievement was driven by strong demand across all product lines and successful expansion into new markets.</p>
        
        <h2>Financial Highlights</h2>
        <ul>
          <li>Revenue: $2.5 billion (↑23% YoY)</li>
          <li>Net Income: $450 million (↑18% YoY)</li>
          <li>Operating Margin: 28%</li>
          <li>EPS: $3.45 (↑20% YoY)</li>
        </ul>
        
        <h2>Key Achievements</h2>
        <p>Our cloud services division exceeded expectations, growing 35% year-over-year and now represents 45% of total revenue. The successful launch of our AI-powered analytics platform has attracted over 1,000 enterprise customers in its first quarter.</p>
        
        <h2>Market Expansion</h2>
        <p>We successfully entered three new international markets, establishing offices in Singapore, Dubai, and São Paulo. These strategic expansions position us for continued growth in emerging markets.</p>
        
        <h2>Future Outlook</h2>
        <p>Looking ahead to 2025, we anticipate continued strong performance driven by product innovation, market expansion, and operational excellence. We project revenue growth of 20-25% for the full year.</p>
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
        <h2>Chairman's Message</h2>
        <p>2024 marked a transformative year for Global Industries. We successfully pivoted our business model towards sustainable manufacturing while maintaining strong financial performance and delivering value to our shareholders.</p>
        
        <h2>Annual Performance</h2>
        <ul>
          <li>Total Revenue: $8.9 billion (↑15% YoY)</li>
          <li>EBITDA: $1.8 billion (↑12% YoY)</li>
          <li>Free Cash Flow: $950 million</li>
          <li>Dividend per Share: $2.80 (↑8% YoY)</li>
        </ul>
        
        <h2>Sustainability Initiatives</h2>
        <p>We reduced our carbon footprint by 30% through renewable energy adoption and process optimization. Our new green manufacturing facilities are now operational in three locations, setting new industry standards for environmental responsibility.</p>
        
        <h2>Innovation & R&D</h2>
        <p>R&D investment increased to $450 million, focusing on next-generation sustainable materials and smart manufacturing technologies. We filed 45 new patents and launched 12 innovative products.</p>
        
        <h2>Strategic Priorities for 2025</h2>
        <p>Our focus remains on sustainable growth, digital transformation, and expanding our global footprint while maintaining operational excellence and strong financial discipline.</p>
      `
    },
    {
      id: 3,
      title: 'Q3 2024 Earnings Report',
      company: 'Finance Solutions',
      logo: 'https://via.placeholder.com/80/7c3aed/ffffff?text=FS',
      date: 'Sep 2024',
      summary: 'Steady growth in challenging market conditions',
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
      id: 4,
      title: 'H1 2024 Performance Review',
      company: 'Retail Dynamics',
      logo: 'https://via.placeholder.com/80/dc2626/ffffff?text=RD',
      date: 'Jul 2024',
      summary: 'E-commerce boom drives record first half',
      content: `
        <h2>First Half Highlights</h2>
        <p>Retail Dynamics achieved unprecedented growth in the first half of 2024, with our e-commerce platform delivering exceptional results and driving overall company performance to new heights.</p>
        
        <h2>H1 2024 Results</h2>
        <ul>
          <li>Total Revenue: $3.5 billion (↑28% YoY)</li>
          <li>E-commerce Revenue: $2.1 billion (↑45% YoY)</li>
          <li>Same-store Sales Growth: 12%</li>
          <li>Operating Income: $420 million (↑35% YoY)</li>
        </ul>
        
        <h2>E-commerce Excellence</h2>
        <p>Our online platform now serves 8 million active customers, a 40% increase from last year. Mobile app downloads exceeded 3 million, with mobile sales accounting for 60% of e-commerce revenue.</p>
        
        <h2>Store Network Optimization</h2>
        <p>Completed renovation of 150 stores with our new experiential retail concept, resulting in 18% average sales lift. Opened 25 new locations in high-growth markets.</p>
        
        <h2>Supply Chain Innovation</h2>
        <p>Implemented AI-driven inventory management system across all locations, reducing stockouts by 35% and improving inventory turnover by 20%.</p>
        
        <h2>H2 2024 Outlook</h2>
        <p>We expect continued strong performance in the second half, with full-year revenue growth projected at 25%+.</p>
      `
    }
  ];

  // Filter reports based on search query
  const filteredReports = reports.filter(report =>
    report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    report.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    report.summary.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openFullScreen = (report) => {
    setSelectedReport(report);
  };

  const closeFullScreen = () => {
    setSelectedReport(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Bar Section */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="relative">
            <input
              type="text"
              placeholder="Search financial reports by company, title, or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 pl-12 pr-4 text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
            />
            <svg
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          {searchQuery && (
            <p className="mt-2 text-sm text-gray-600">
              Found {filteredReports.length} report{filteredReports.length !== 1 ? 's' : ''}
            </p>
          )}
        </div>
      </div>

      {/* Reports Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Board Meeting Outcomes</h1>
        
        {filteredReports.length === 0 ? (
          <div className="text-center py-12">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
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
            <h3 className="mt-2 text-sm font-medium text-gray-900">No reports found</h3>
            <p className="mt-1 text-sm text-gray-500">Try adjusting your search criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReports.map((report) => (
              <div
                key={report.id}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden"
              >
                {/* Card Header */}
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <img
                      src={report.logo}
                      alt={`${report.company} logo`}
                      className="w-16 h-16 rounded-lg object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-2">
                        {report.title}
                      </h3>
                      <p className="text-sm text-gray-600">{report.company}</p>
                      <p className="text-xs text-gray-500 mt-1">{report.date}</p>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-sm text-gray-700 mb-4 line-clamp-2">
                    {report.summary}
                  </p>

                  {/* Read More Button */}
                  <button
                    onClick={() => openFullScreen(report)}
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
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
                  src={selectedReport.logo}
                  alt={`${selectedReport.company} logo`}
                  className="w-16 h-16 rounded-lg object-cover shrink-0"
                />
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-1">
                    {selectedReport.title}
                  </h2>
                  <p className="text-gray-600">{selectedReport.company}</p>
                  <p className="text-sm text-gray-500 mt-1">{selectedReport.date}</p>
                </div>
              </div>
              <button
                onClick={closeFullScreen}
                className="ml-4 text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Close"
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
            <div className="flex-1 overflow-y-auto p-6">
              <div
                className="prose prose-sm sm:prose lg:prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: selectedReport.content }}
                style={{
                  lineHeight: '1.8',
                }}
              />
            </div>

            {/* Modal Footer */}
            <div className="border-t border-gray-200 p-6 bg-gray-50">
              <button
                onClick={closeFullScreen}
                className="w-full sm:w-auto bg-gray-600 hover:bg-gray-700 text-white font-medium py-2 px-6 rounded-lg transition-colors duration-200"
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

export default BoardMeetingOutcomes;