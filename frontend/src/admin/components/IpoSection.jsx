import { useState } from 'react';
import { TrendingUp, ExternalLink, LineChart, BarChart3 } from 'lucide-react';

export default function IpoSection() {
  const [ipoType, setIpoType] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    link: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitting:', { ipoType, formData });
    // Handle form submission
  };

  const resetForm = () => {
    setIpoType(null);
    setFormData({ title: '', link: '' });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-4 mb-3">
          <div className="w-12 h-12 bg-linear-to-br from-violet-400 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900">IPO Management</h2>
            <p className="text-gray-500 text-sm mt-1">Manage mainline and SME IPO listings</p>
          </div>
        </div>
      </div>

      {!ipoType ? (
        <div className="space-y-4">
          <label className="block text-base font-semibold text-gray-700">
            Select IPO Type
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <button
              onClick={() => setIpoType('mainline')}
              className="group relative bg-linear-to-br from-violet-50 via-purple-50 to-fuchsia-50 hover:from-violet-100 hover:via-purple-100 hover:to-fuchsia-100 border-2 border-violet-200 hover:border-violet-400 rounded-2xl p-6 transition-all duration-300 text-left shadow-sm hover:shadow-xl transform hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-linear-to-br from-violet-400 to-purple-500 rounded-xl flex items-center justify-center shrink-0 shadow-md">
                  <LineChart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">Mainline IPO</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Large-scale public offerings on main board
                  </p>
                </div>
              </div>
            </button>

            <button
              onClick={() => setIpoType('sme')}
              className="group relative bg-linear-to-br from-pink-50 via-rose-50 to-red-50 hover:from-pink-100 hover:via-rose-100 hover:to-red-100 border-2 border-pink-200 hover:border-pink-400 rounded-2xl p-6 transition-all duration-300 text-left shadow-sm hover:shadow-xl transform hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-linear-to-br from-pink-400 to-rose-500 rounded-xl flex items-center justify-center shrink-0 shadow-md">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">SME IPO</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Small and medium enterprise offerings
                  </p>
                </div>
              </div>
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-linear-to-r from-violet-50 to-purple-50 rounded-2xl p-5 border-2 border-violet-200 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-violet-500 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-xs font-medium text-violet-700 uppercase tracking-wider">IPO Type</div>
                <div className="text-lg font-bold text-violet-900">
                  {ipoType === 'mainline' ? 'Mainline IPO' : 'SME IPO'}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
              Title
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-violet-500 focus:ring-4 focus:ring-violet-100 outline-none transition-all bg-white shadow-sm"
              placeholder="Enter IPO title"
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
              <ExternalLink className="w-4 h-4" />
              Link
            </label>
            <input
              type="url"
              required
              value={formData.link}
              onChange={(e) => setFormData({ ...formData, link: e.target.value })}
              className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-violet-500 focus:ring-4 focus:ring-violet-100 outline-none transition-all bg-white shadow-sm"
              placeholder="https://example.com/ipo-details"
            />
          </div>

          <div className="flex gap-3 pt-6">
            <button
              type="submit"
              className="flex-1 bg-linear-to-r from-violet-500 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-violet-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Submit IPO
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="px-8 py-4 rounded-xl font-semibold border-2 border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all shadow-sm"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
