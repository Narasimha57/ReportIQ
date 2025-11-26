import { useState } from 'react';
import { Upload, Calendar, Newspaper, Users, Presentation } from 'lucide-react';

export default function NewsSection() {
  const [formData, setFormData] = useState({
    date: '',
    eventType: null,
    logo: null,
  });

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, logo: e.target.files[0] });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitting:', formData);
    // Handle form submission
  };

  const resetForm = () => {
    setFormData({ date: '', eventType: null, logo: null });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-4 mb-3">
          <div className="w-12 h-12 bg-linear-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center shadow-lg">
            <Newspaper className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900">News Management</h2>
            <p className="text-gray-500 text-sm mt-1">Publish upcoming events and announcements</p>
          </div>
        </div>
      </div>

      <div className="bg-linear-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <Newspaper className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-xs font-medium text-blue-700 uppercase tracking-wider">Category</div>
            <div className="text-lg font-bold text-blue-900">Upcoming Events List</div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
            <Calendar className="w-4 h-4" />
            Event Date
          </label>
          <input
            type="date"
            required
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all bg-white shadow-sm"
          />
        </div>

        <div className="space-y-3">
          <label className="block text-sm font-semibold text-gray-700">
            Event Type
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, eventType: 'board-meeting' })}
              className={`group p-6 rounded-xl border-2 transition-all duration-200 text-left ${
                formData.eventType === 'board-meeting'
                  ? 'bg-blue-50 border-blue-500 shadow-md ring-4 ring-blue-100'
                  : 'bg-white border-gray-200 hover:border-blue-300 hover:shadow-sm'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
                  formData.eventType === 'board-meeting' 
                    ? 'bg-linear-to-br from-blue-400 to-indigo-500 shadow-md' 
                    : 'bg-gray-100 group-hover:bg-blue-100'
                }`}>
                  <Users className={`w-5 h-5 ${formData.eventType === 'board-meeting' ? 'text-white' : 'text-gray-600'}`} />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">Board Meeting</div>
                  <div className="text-sm text-gray-600">
                    Internal board meeting event
                  </div>
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setFormData({ ...formData, eventType: 'conference' })}
              className={`group p-6 rounded-xl border-2 transition-all duration-200 text-left ${
                formData.eventType === 'conference'
                  ? 'bg-purple-50 border-purple-500 shadow-md ring-4 ring-purple-100'
                  : 'bg-white border-gray-200 hover:border-purple-300 hover:shadow-sm'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
                  formData.eventType === 'conference' 
                    ? 'bg-linear-to-br from-purple-400 to-fuchsia-500 shadow-md' 
                    : 'bg-gray-100 group-hover:bg-purple-100'
                }`}>
                  <Presentation className={`w-5 h-5 ${formData.eventType === 'conference' ? 'text-white' : 'text-gray-600'}`} />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">Conference</div>
                  <div className="text-sm text-gray-600">
                    External conference or public event
                  </div>
                </div>
              </div>
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700">
            Company Logo
          </label>
          <div className="relative">
            <input
              type="file"
              required
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              id="news-logo-upload"
            />
            <label
              htmlFor="news-logo-upload"
              className="flex items-center justify-center w-full px-6 py-10 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all cursor-pointer group bg-white shadow-sm"
            >
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-linear-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Upload className="w-8 h-8 text-white" />
                </div>
                <div className="text-base font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
                  {formData.logo ? formData.logo.name : 'Click to upload company logo'}
                </div>
                <div className="text-sm text-gray-500 mt-1">
                  PNG, JPG or WEBP
                </div>
              </div>
            </label>
          </div>
        </div>

        <div className="flex gap-3 pt-6">
          <button
            type="submit"
            className="flex-1 bg-linear-to-r from-blue-500 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Submit Event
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
    </div>
  );
}
