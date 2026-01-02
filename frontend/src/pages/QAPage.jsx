import React, { useState } from "react";

const QAPage = () => {
  const [expandedId, setExpandedId] = useState(null);

  const questions = [
    {
      id: 1,
      category: "Reports",
      question: "How do I access financial reports on ReportIQ?",
      answer:
        "Navigate to the 'Reports' menu in the navbar and select 'Financial Reports'. You can search for specific companies or browse through all available reports. Click on any report card to view the full details.",
    },
    {
      id: 2,
      category: "Reports",
      question: "What types of reports are available on the platform?",
      answer:
        "ReportIQ provides three main types of reports: Financial Reports (quarterly and annual results), Board Meeting Outcomes (resolutions and decisions), and Company Outcomes (announcements and updates).",
    },
    {
      id: 3,
      category: "IPO",
      question: "How can I track current IPOs?",
      answer:
        "Visit the IPO Dashboard from the navbar. You can filter IPOs by status: Current IPO (ongoing), Upcoming IPO (scheduled), or Past IPO (closed). The dashboard shows both Mainline and SME IPOs with open and close dates.",
    },
    {
      id: 4,
      category: "IPO",
      question: "What information is provided for each IPO?",
      answer:
        "Each IPO listing includes the company name, IPO category (Mainline or SME), opening date, closing date, and current status. You can click on any IPO for more detailed information.",
    },
    {
      id: 5,
      category: "News",
      question: "Where can I find upcoming corporate events?",
      answer:
        "Go to 'News' in the navbar and select 'Upcoming Events List'. You'll find a comprehensive list of scheduled events including board meetings, conferences, and AGMs with dates and company details.",
    },
    {
      id: 6,
      category: "News",
      question: "How are events categorized on the platform?",
      answer:
        "Events are categorized by type: Board Meetings, Conferences, and AGMs (Annual General Meetings). You can filter events by category to view specific types of corporate events.",
    },
    {
      id: 7,
      category: "Reports",
      question: "Can I search for specific company reports?",
      answer:
        "Yes! Each reports page has a search bar at the top. Simply type the company name or keywords related to the report you're looking for, and the results will filter automatically.",
    },
    {
      id: 8,
      category: "IPO",
      question: "What's the difference between Mainline and SME IPOs?",
      answer:
        "Mainline IPOs are for larger companies listing on the main stock exchange board, typically requiring higher capital and compliance. SME IPOs are for Small and Medium Enterprises with relaxed listing requirements and lower capital thresholds.",
    },
    {
      id: 9,
      category: "News",
      question: "How often is the platform updated with new information?",
      answer:
        "ReportIQ is updated in real-time as new reports, IPOs, and events are published. The HeroSection on the homepage always displays the most recent upload across all categories.",
    },
    {
      id: 10,
      category: "Reports",
      question: "Can I download or save reports for offline viewing?",
      answer:
        "Currently, reports can be viewed in a full-screen modal on the platform. You can read the complete content, and we recommend bookmarking important reports in your browser for quick access.",
    },
  ];

  const toggleQuestion = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getCategoryStyle = (category) => {
    switch (category) {
      case "Reports":
        return "bg-slate-100 text-slate-700 border-slate-200";
      case "IPO":
        return "bg-slate-900 text-white border-slate-900";
      case "News":
        return "bg-white text-slate-900 border-slate-200 border";
      default:
        return "bg-slate-50 text-slate-500 border-slate-100";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Minimalist Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-slate-600 text-lg max-w-xl mx-auto">
            Everything you need to know about navigating and using ReportIQ.
          </p>
        </div>

        {/* Q&A List */}
        <div className="space-y-4">
          {questions.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg border border-slate-200 overflow-hidden hover:border-slate-300 transition-colors"
            >
              <button
                onClick={() => toggleQuestion(item.id)}
                className="w-full px-6 py-5 flex items-start justify-between text-left group"
              >
                <div className="flex-1 pr-6">
                  <div className="mb-2">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${getCategoryStyle(
                        item.category
                      )}`}
                    >
                      {item.category}
                    </span>
                  </div>
                  <h3
                    className={`text-base font-bold transition-colors ${
                      expandedId === item.id
                        ? "text-slate-900"
                        : "text-slate-700 group-hover:text-slate-900"
                    }`}
                  >
                    {item.question}
                  </h3>
                </div>
                <div
                  className={`mt-1 transition-transform duration-200 ${
                    expandedId === item.id ? "rotate-180" : ""
                  }`}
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
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </button>

              <div
                className={`grid transition-all duration-200 ease-in-out ${
                  expandedId === item.id
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-6 pb-6 pt-0">
                    <p className="text-slate-600 leading-relaxed border-t border-slate-50 pt-4">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="mt-16 text-center">
          <p className="text-slate-500 mb-4 font-medium">
            Still have questions?
          </p>
          <a
            href="mailto:support@reportiq.com"
            className="inline-flex items-center justify-center px-6 py-3 border border-slate-200 text-base font-bold rounded-lg text-slate-900 bg-white hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default QAPage;
