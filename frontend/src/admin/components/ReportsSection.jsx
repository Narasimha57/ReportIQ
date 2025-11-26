//
import { useState } from "react";
import axios from "axios";
import { Upload, FileText, Building2, Users } from "lucide-react";

export default function ReportsSection() {
  const [reportType, setReportType] = useState(null);
  const [companyCategory, setCompanyCategory] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    content: "",
    thumbnailUrl: null,
  });

  // Change button after success
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, logo: e.target.files[0] });
    }
  };

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const token = localStorage.getItem("adminToken");
      if (!token) {
        alert("Please login first");
        setIsLoading(false);
        return;
      }

      let logoUrl = "";

      // 1. Upload Image
      if (formData.logo) {
        const imageForm = new FormData();
        imageForm.append("image", formData.logo);

        const uploadRes = await axios.post(
          "http://localhost:3000/v1/upload/image",
          imageForm,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        );

        // Construct URL from response (assuming backend returns imageId)
        // Adjust this based on your actual backend response structure
        // The controller returns: { message, imageId, originalName, size }
        // And the get route is: /v1/upload/image/:id
        logoUrl = `http://localhost:3000/v1/upload/image/${uploadRes.data.imageId}`;
      }

      // 2. Create Blog
      const blogData = {
        type: reportType,
        title: formData.title,
        description: formData.description,
        content: formData.content,
        thumbnailUrl: logoUrl,
      };

      await axios.post("http://localhost:3000/v1/blogs", blogData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      setIsSubmitted(true);
    } catch (error) {
      console.error("Submission error", error);
      alert(error.response?.data?.message || "Submission failed");
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setReportType(null);
    setCompanyCategory(null);
    setFormData({ title: "", description: "", content: "", logo: null });
    setIsSubmitted(false);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-4 mb-3">
          <div className="w-12 h-12 bg-linear-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Reports Management
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Manage financial and board meeting reports
            </p>
          </div>
        </div>
      </div>

      {!reportType ? (
        <div className="space-y-4">
          <label className="block text-base font-semibold text-gray-700">
            Select Report Type
          </label>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Financial */}
            <button
              onClick={() => setReportType("financial")}
              className="group relative bg-linear-to-br from-emerald-50 via-teal-50 to-cyan-50 hover:from-emerald-100 hover:via-teal-100 hover:to-cyan-100 border-2 border-emerald-200 hover:border-emerald-400 rounded-2xl p-6 transition-all duration-300 text-left shadow-sm hover:shadow-xl transform hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-linear-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center shrink-0 shadow-md">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    Financial Reports
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Quarterly and annual financial statements
                  </p>
                </div>
              </div>
            </button>

            {/* Board Meeting */}
            <button
              onClick={() => setReportType("board-meeting")}
              className="group relative bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50 hover:from-blue-100 hover:via-indigo-100 hover:to-purple-100 border-2 border-blue-200 hover:border-blue-400 rounded-2xl p-6 transition-all duration-300 text-left shadow-sm hover:shadow-xl transform hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-linear-to-br from-blue-400 to-indigo-500 rounded-xl flex items-center justify-center shrink-0 shadow-md">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    Board Meeting Outcomes
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Results and decisions from board meetings
                  </p>
                </div>
              </div>
            </button>

            {/* Company */}
            <button
              onClick={() => setReportType("company")}
              className="group relative bg-linear-to-br from-violet-50 via-purple-50 to-fuchsia-50 hover:from-violet-100 hover:via-purple-100 hover:to-fuchsia-100 border-2 border-violet-200 hover:border-violet-400 rounded-2xl p-6 transition-all duration-300 text-left shadow-sm hover:shadow-xl transform hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-linear-to-br from-violet-400 to-purple-500 rounded-xl flex items-center justify-center shrink-0 shadow-md">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    Company Outcomes
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Combined financial and board meeting reports
                  </p>
                </div>
              </div>
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-linear-to-r from-emerald-50 to-teal-50 rounded-2xl p-5 border-2 border-emerald-200 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-xs font-medium text-emerald-700 uppercase tracking-wider">
                  Report Type
                </div>
                <div className="text-lg font-bold text-emerald-900">
                  {reportType === "financial" && "Financial Reports"}
                  {reportType === "board-meeting" && "Board Meeting Outcomes"}
                  {reportType === "company" && "Company Outcomes"}
                </div>
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
              Title
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 outline-none transition-all bg-white shadow-sm"
              placeholder="Enter report title"
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
              Description
            </label>
            <textarea
              required
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              rows={5}
              className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 outline-none transition-all resize-none bg-white shadow-sm"
              placeholder="Enter report description"
            />
          </div>

          {/* Content */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
              Content
            </label>
            <textarea
              required
              value={formData.content}
              onChange={(e) =>
                setFormData({ ...formData, content: e.target.value })
              }
              rows={10}
              className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 outline-none transition-all resize-none bg-white shadow-sm"
              placeholder="Enter detailed report content"
            />
          </div>

          {/* Logo Upload */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
              Logo (jpg, jpeg, png)
            </label>

            <input
              type="file"
              required
              accept=".jpg,.jpeg,.png"
              onChange={handleFileChange}
              className="hidden"
              id="logo-upload"
            />

            <label
              htmlFor="logo-upload"
              className="flex items-center justify-center w-full px-6 py-10 border-2 border-dashed border-gray-300 rounded-xl hover:border-emerald-500 hover:bg-emerald-50 transition-all cursor-pointer group bg-white shadow-sm"
            >
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-linear-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Upload className="w-8 h-8 text-white" />
                </div>
                <div className="text-base font-medium text-gray-700 group-hover:text-emerald-600 transition-colors">
                  {formData.logo ? formData.logo.name : "Click to upload logo"}
                </div>
                <div className="text-sm text-gray-500 mt-1">JPG, JPEG, PNG</div>
              </div>
            </label>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-6">
            <button
              type="submit"
              disabled={isSubmitted || isLoading}
              className={`flex-1 px-8 py-4 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-white ${
                isSubmitted || isLoading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-linear-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700"
              }`}
            >
              {isLoading ? "Submitting..." : isSubmitted ? "Submitted" : "Submit Report"}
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
