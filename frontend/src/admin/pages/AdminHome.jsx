import { useState } from 'react';
import { FileText, Newspaper, TrendingUp, ArrowLeft } from 'lucide-react';
import ReportsSection from '../components/ReportsSection';
import NewsSection from '../components/NewsSection';
import IpoSection from '../components/IpoSection';

export default function AdminHome() {
  const [activeSection, setActiveSection] = useState(null);

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-10">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-block">
            <h1 className="text-5xl font-bold bg-linear-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent mb-3">
            Welcome Admin...!
            </h1>
            <div className="h-1 w-full bg-linear-to-r from-blue-600 via-indigo-600 to-violet-600 rounded-full"></div>
          </div>
          <p className="text-gray-600 mt-4 text-lg">
            Manage reports, news, and IPO information with ease
          </p>
        </div>

        {/* Main Navigation Cards */}
        {!activeSection && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <button
              onClick={() => setActiveSection('reports')}
              className="group relative bg-white rounded-3xl p-8 shadow-md hover:shadow-2xl transition-all duration-500 border-2 border-gray-100 hover:border-emerald-300 text-left overflow-hidden transform hover:-translate-y-2"
            >
              <div className="absolute inset-0 bg-linear-to-br from-emerald-400/5 via-teal-400/5 to-cyan-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <div className="w-16 h-16 bg-linear-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors">
                  Reports
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Manage financial reports, board meeting outcomes, and company updates
                </p>
                <div className="mt-4 text-emerald-600 font-semibold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">
                  Open <span className="text-xl">→</span>
                </div>
              </div>
            </button>

            <button
              onClick={() => setActiveSection('news')}
              className="group relative bg-white rounded-3xl p-8 shadow-md hover:shadow-2xl transition-all duration-500 border-2 border-gray-100 hover:border-blue-300 text-left overflow-hidden transform hover:-translate-y-2"
            >
              <div className="absolute inset-0 bg-linear-to-br from-blue-400/5 via-indigo-400/5 to-purple-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <div className="w-16 h-16 bg-linear-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
                  <Newspaper className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  News
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Publish upcoming events and company announcements
                </p>
                <div className="mt-4 text-blue-600 font-semibold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">
                  Open <span className="text-xl">→</span>
                </div>
              </div>
            </button>

            <button
              onClick={() => setActiveSection('ipo')}
              className="group relative bg-white rounded-3xl p-8 shadow-md hover:shadow-2xl transition-all duration-500 border-2 border-gray-100 hover:border-violet-300 text-left overflow-hidden transform hover:-translate-y-2"
            >
              <div className="absolute inset-0 bg-linear-to-br from-violet-400/5 via-purple-400/5 to-fuchsia-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <div className="w-16 h-16 bg-linear-to-br from-violet-400 to-purple-500 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-violet-600 transition-colors">
                  IPO
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Manage mainline and SME IPO listings
                </p>
                <div className="mt-4 text-violet-600 font-semibold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">
                  Open <span className="text-xl">→</span>
                </div>
              </div>
            </button>
          </div>
        )}

        {/* Active Section */}
        {activeSection && (
          <div className="bg-white rounded-3xl shadow-lg border-2 border-gray-100 p-10">
            <button
              onClick={() => setActiveSection(null)}
              className="mb-8 px-5 py-2.5 text-sm font-semibold text-gray-600 hover:text-gray-900 transition-colors flex items-center gap-2 hover:bg-gray-100 rounded-lg group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back to Dashboard
            </button>

            {activeSection === 'reports' && <ReportsSection />}
            {activeSection === 'news' && <NewsSection />}
            {activeSection === 'ipo' && <IpoSection />}
          </div>
        )}
      </div>
    </div>
  );
}
