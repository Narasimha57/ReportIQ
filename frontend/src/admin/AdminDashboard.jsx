import React, { useState, useEffect } from "react";
import {
  Plus,
  Edit2,
  Trash2,
  Search,
  X,
  Save,
  Loader2,
  LogOut,
  Eye,
  FileText,
  LayoutDashboard,
  Calendar,
  TrendingUp,
  FileBarChart,
  Grid,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const UPLOAD_URL = `${import.meta.env.VITE_API_BASE_URL}/upload/image`;
const IMG_BASE_URL = import.meta.env.VITE_IMG_BASE_URL;

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("reports");
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [currentItem, setCurrentItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [viewDescription, setViewDescription] = useState(null);
  const [adminName, setAdminName] = useState(
    localStorage.getItem("adminName") || "Administrator"
  );
  const [adminEmail, setAdminEmail] = useState(
    localStorage.getItem("adminEmail") || "System Superuser"
  );

  const [data, setData] = useState({
    reports: [],
    events: [],
    ipo: [],
  });

  const sections = {
    reports: "Reports",
    events: "Events",
    ipo: "IPO",
  };

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminName");
    localStorage.removeItem("adminEmail");
    navigate("/");
  };

  // Fetch all section data
  const fetchData = async () => {
    setLoading(true);
    try {
      const [reportsRes, eventsRes, ipoRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/blogs`),
        axios.get(`${API_BASE_URL}/api/eventtypes`),
        axios.get(`${API_BASE_URL}/api/ipos`),
      ]);

      setData({
        reports: reportsRes.data.data || [],
        events: eventsRes.data.data || [],
        ipo: ipoRes.data.data || [],
      });
      setError(null);
    } catch (err) {
      console.error("Error fetching data:", err);
      setError("Failed to load data. Check backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getCurrentData = () => {
    return data[activeSection] || [];
  };

  // 🔍 Search Filter
  const searchLower = searchTerm.toLowerCase();
  const filteredData = getCurrentData().filter((item) =>
    Object.values(item).some((val) =>
      String(val).toLowerCase().includes(searchLower)
    )
  );

  // ➕ Add New Entry
  const handleAdd = () => {
    setModalMode("add");
    setCurrentItem(null);
    setShowModal(true);
  };

  // ✏ Edit Entry
  const handleEdit = (item) => {
    setModalMode("edit");
    setCurrentItem(item);
    setShowModal(true);
  };

  // 🗑 Delete Entry
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure to delete?")) return;

    try {
      let url = "";
      if (activeSection === "reports") url = `${API_BASE_URL}/blogs/${id}`;
      if (activeSection === "events")
        url = `${API_BASE_URL}/api/eventtypes/${id}`;
      if (activeSection === "ipo") url = `${API_BASE_URL}/api/ipos/${id}`;

      await axios.delete(url);
      fetchData();
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete item.");
    }
  };

  // 💾 Save or Update Entry
  const handleSave = async (payload) => {
    try {
      if (modalMode === "add") {
        if (activeSection === "reports")
          await axios.post(`${API_BASE_URL}/blogs`, payload);
        if (activeSection === "events")
          await axios.post(`${API_BASE_URL}/api/eventtypes`, payload);
        if (activeSection === "ipo")
          await axios.post(`${API_BASE_URL}/api/ipos`, payload);
      } else {
        const id = currentItem._id;
        if (activeSection === "reports")
          await axios.put(`${API_BASE_URL}/blogs/${id}`, payload);
        if (activeSection === "events")
          await axios.put(`${API_BASE_URL}/api/eventtypes/${id}`, payload);
        if (activeSection === "ipo")
          await axios.put(`${API_BASE_URL}/api/ipos/${id}`, payload);
      }

      setShowModal(false);
      fetchData();
    } catch (err) {
      console.error("Save failed:", err);
      alert("Failed to save changes.");
    }
  };

  const getStats = () => {
    if (activeSection === "reports") {
      return [
        {
          label: "Total Reports",
          value: data.reports.length,
          icon: FileText,
          color: "text-blue-600",
          bg: "bg-blue-50",
        },
        {
          label: "Financial",
          value: data.reports.filter((r) => r.type === "financial").length,
          icon: FileBarChart,
          color: "text-emerald-600",
          bg: "bg-emerald-50",
        },
        {
          label: "Outcomes",
          value: data.reports.filter((r) => r.type !== "financial").length,
          icon: FileText,
          color: "text-purple-600",
          bg: "bg-purple-50",
        },
      ];
    } else if (activeSection === "events") {
      return [
        {
          label: "Total Events",
          value: data.events.length,
          icon: Calendar,
          color: "text-purple-600",
          bg: "bg-purple-50",
        },
        {
          label: "Upcoming",
          value: data.events.length,
          icon: Calendar,
          color: "text-blue-600",
          bg: "bg-blue-50",
        },
      ];
    } else {
      return [
        {
          label: "Total IPOs",
          value: data.ipo.length,
          icon: TrendingUp,
          color: "text-teal-600",
          bg: "bg-teal-50",
        },
        {
          label: "Active",
          value: data.ipo.filter((i) => i.type === "IPO-ongoing").length,
          icon: ArrowUpRight,
          color: "text-blue-600",
          bg: "bg-blue-50",
        },
        {
          label: "Upcoming",
          value: data.ipo.filter((i) => i.type === "IPO-upcoming").length,
          icon: Calendar,
          color: "text-amber-600",
          bg: "bg-amber-50",
        },
      ];
    }
  };

  const renderTableHeaders = () => {
    if (activeSection === "reports") {
      return (
        <tr className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50/50">
          <th className="px-6 py-4">Report Details</th>
          <th className="px-6 py-4">Category</th>
          <th className="px-6 py-4 text-center">Date</th>
          <th className="px-6 py-4 text-right">Actions</th>
        </tr>
      );
    } else if (activeSection === "events") {
      return (
        <tr className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50/50">
          <th className="px-6 py-4">Event Info</th>
          <th className="px-6 py-4">Type</th>
          <th className="px-6 py-4 text-center">Date</th>
          <th className="px-6 py-4 text-right">Actions</th>
        </tr>
      );
    } else {
      return (
        <tr className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50/50">
          <th className="px-6 py-4">Company</th>
          <th className="px-6 py-4">Category</th>
          <th className="px-6 py-4">Status</th>
          <th className="px-6 py-4">Description</th>
          <th className="px-6 py-4 text-center">Dates</th>
          <th className="px-6 py-4 text-right">Actions</th>
        </tr>
      );
    }
  };

  const renderTableRow = (item) => {
    if (activeSection === "reports") {
      return (
        <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors group">
          <td className="px-6 py-4">
            <div className="flex items-center gap-3">
              {item.logoUrl ? (
                <img
                  src={`${IMG_BASE_URL}${item.logoUrl}`}
                  className="w-8 h-8 rounded border object-contain bg-white"
                  alt=""
                />
              ) : (
                <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-slate-400">
                  <FileText size={16} />
                </div>
              )}
              <div className="min-w-0">
                <div className="text-sm font-bold text-slate-900 truncate">
                  {item.title}
                </div>
                <div className="text-[10px] text-slate-500 truncate mt-0.5">
                  {item.description}
                </div>
              </div>
            </div>
          </td>
          <td className="px-6 py-4">
            <span
              className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider ${
                item.type === "financial"
                  ? "bg-blue-50 text-blue-600"
                  : "bg-purple-50 text-purple-600"
              }`}
            >
              {item.type?.replace("-", " ")}
            </span>
          </td>
          <td className="px-6 py-4 text-center">
            <div className="text-xs font-bold text-slate-700">
              {new Date(item.date).toLocaleDateString()}
            </div>
          </td>
          <td className="px-6 py-4">
            <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => handleEdit(item)}
                className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
              >
                <Edit2 size={16} />
              </button>
              <button
                onClick={() => handleDelete(item._id)}
                className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </td>
        </tr>
      );
    } else if (activeSection === "events") {
      return (
        <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors group">
          <td className="px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-slate-400">
                <Calendar size={16} />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold text-slate-900 truncate">
                  {item.eventTitle}
                </div>
                <div className="text-[10px] text-slate-500 truncate mt-0.5">
                  {item.companyName}
                </div>
              </div>
            </div>
          </td>
          <td className="px-6 py-4 text-sm text-slate-600 font-medium">
            {item.eventType}
          </td>
          <td className="px-6 py-4 text-center">
            <div className="text-xs font-bold text-slate-700">
              {new Date(item.eventDate).toLocaleDateString()}
            </div>
          </td>
          <td className="px-6 py-4 text-right">
            <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => handleEdit(item)}
                className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
              >
                <Edit2 size={16} />
              </button>
              <button
                onClick={() => handleDelete(item._id)}
                className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </td>
        </tr>
      );
    } else {
      return (
        <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors group">
          <td className="px-6 py-4 font-bold text-slate-900 text-sm">
            {item.companyName}
          </td>
          <td className="px-6 py-4 text-xs font-medium text-slate-500">
            {item.category}
          </td>
          <td className="px-6 py-4">
            <span
              className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider ${
                item.type === "IPO-ongoing"
                  ? "bg-emerald-50 text-emerald-600"
                  : item.type === "IPO-upcoming"
                  ? "bg-blue-50 text-blue-600"
                  : "bg-slate-100 text-slate-500"
              }`}
            >
              {item.type?.replace("IPO-", "")}
            </span>
          </td>
          <td className="px-6 py-4">
            <div className="flex items-center gap-2 group/desc">
              <p className="text-xs text-slate-500 truncate w-32">
                {item.description || "No description"}
              </p>
              {item.description && (
                <button
                  onClick={() => setViewDescription(item.description)}
                  className="text-blue-500 hover:scale-110 transition-transform"
                >
                  <Eye size={14} />
                </button>
              )}
            </div>
          </td>
          <td className="px-6 py-4 text-center">
            <div className="text-[10px] font-bold text-slate-400">
              OPEN: {new Date(item.openDate).toLocaleDateString()}
            </div>
            <div className="text-[10px] font-bold text-slate-400">
              CLOSE: {new Date(item.closeDate).toLocaleDateString()}
            </div>
          </td>
          <td className="px-6 py-4 text-right">
            <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => handleEdit(item)}
                className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
              >
                <Edit2 size={16} />
              </button>
              <button
                onClick={() => handleDelete(item._id)}
                className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </td>
        </tr>
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      {/* Sidebar Redesign */}
      <aside className="w-72 bg-slate-900 border-r border-slate-800 flex flex-col fixed inset-y-0 z-50">
        <div className="p-8 pb-4">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-900/40">
              <LayoutDashboard className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-lg font-black text-white tracking-tight uppercase">
                Report<span className="text-blue-500">IQ</span>
              </h1>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                Admin Panel
              </p>
            </div>
          </div>

          <nav className="space-y-1.5">
            {Object.entries(sections).map(([key, name]) => (
              <button
                key={key}
                onClick={() => setActiveSection(key)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all font-bold text-sm tracking-wide ${
                  activeSection === key
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-900/40"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                }`}
              >
                <div className="flex items-center gap-3">
                  {key === "reports" && <FileText size={18} />}
                  {key === "events" && <Calendar size={18} />}
                  {key === "ipo" && <TrendingUp size={18} />}
                  {name}
                </div>
                {activeSection === key && <ChevronRight size={14} />}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-slate-800/50">
          <div className="bg-slate-800/40 rounded-2xl p-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-white font-black text-sm">
                {adminName.substring(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-black text-white truncate">
                  {adminName}
                </p>
                <p className="text-[10px] text-slate-500 font-bold truncate">
                  {adminEmail}
                </p>
              </div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-3 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-xl transition-all font-bold text-xs uppercase tracking-widest"
          >
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Redesign */}
      <main className="flex-1 ml-72">
        {/* Top Header */}
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-10 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <div className="relative w-80 group">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors"
                size={18}
              />
              <input
                type="text"
                placeholder={`Search ${activeSection}...`}
                className="w-full pl-12 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all text-sm font-medium"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={handleAdd}
              className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-black transition-all shadow-lg shadow-slate-200"
            >
              <Plus size={18} /> New Entry
            </button>
          </div>
        </header>

        <div className="p-10 max-w-[1600px] mx-auto">
          {/* Section Breadcrumb & Title */}
          <div className="mb-8">
            <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
              {/* <span>Management</span> */}
              <ChevronRight size={10} />
              <span className="text-blue-600">{sections[activeSection]}</span>
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              {sections[activeSection]}{" "}
              
            </h2>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {getStats().map((stat, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-14 h-14 rounded-2xl ${stat.bg} flex items-center justify-center transition-transform group-hover:scale-110`}
                  >
                    <stat.icon size={24} className={stat.color} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                      {stat.label}
                    </p>
                    <p className="text-2xl font-black text-slate-900">
                      {stat.value}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Data List Container */}
          <div className="bg-white rounded-[40px] shadow-sm border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              {loading ? (
                <div className="flex flex-col items-center justify-center py-20 gap-4">
                  <div className="w-12 h-12 border-4 border-slate-100 border-t-blue-600 rounded-full animate-spin"></div>
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest">
                    Fetching data...
                  </p>
                </div>
              ) : error ? (
                <div className="p-10 text-center">
                  <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <X size={40} className="text-red-500" />
                  </div>
                  <h3 className="text-lg font-black text-slate-900 uppercase">
                    Load Error
                  </h3>
                  <p className="text-sm text-slate-500 font-medium mb-6">
                    {error}
                  </p>
                  <button
                    onClick={fetchData}
                    className="px-6 py-2 bg-slate-900 text-white rounded-xl font-bold text-xs uppercase transition-all"
                  >
                    Retry Load
                  </button>
                </div>
              ) : (
                <table className="w-full">
                  <thead>{renderTableHeaders()}</thead>
                  <tbody className="divide-y divide-slate-50">
                    {filteredData.length === 0 ? (
                      <tr>
                        <td colSpan="10" className="py-20 text-center">
                          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Grid size={32} className="text-slate-200" />
                          </div>
                          <p className="text-xs font-black text-slate-300 uppercase tracking-widest">
                            No matching results
                          </p>
                        </td>
                      </tr>
                    ) : (
                      filteredData.map((item) => renderTableRow(item))
                    )}
                  </tbody>
                </table>
              )}
            </div>

            <div className="p-6 bg-slate-50/50 border-t border-slate-50 flex items-center justify-between">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                Showing {filteredData.length} records
              </p>
              <div className="flex gap-2">
                <button className="p-2 border border-slate-200 rounded-lg text-slate-400 hover:bg-white transition-colors">
                  <ChevronRight size={14} className="rotate-180" />
                </button>
                <button className="p-2 border border-slate-200 rounded-lg text-slate-400 hover:bg-white transition-colors">
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Form Modal */}
      {showModal && (
        <FormModal
          mode={modalMode}
          section={activeSection}
          item={currentItem}
          onSave={handleSave}
          onClose={() => setShowModal(false)}
        />
      )}

      {/* Description View Modal */}
      {viewDescription && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex justify-center items-center p-4 z-[100] animate-in fade-in duration-300">
          <div className="bg-white max-w-2xl w-full rounded-[40px] shadow-2xl border border-slate-100 overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="px-10 py-8 border-b border-slate-50 flex justify-between items-start bg-slate-50/30">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                  Information <span className="text-blue-600">Overview</span>
                </h3>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">
                  Full Detailed Description
                </p>
              </div>
              <button
                onClick={() => setViewDescription(null)}
                className="p-3 bg-white border border-slate-100 rounded-2xl text-slate-400 hover:text-red-500 hover:border-red-100 transition-all active:scale-90 shadow-sm"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-10">
              <div className="bg-slate-50 rounded-3xl p-8 max-h-[50vh] overflow-y-auto custom-scrollbar border border-slate-100">
                <p className="text-slate-600 leading-relaxed font-medium text-sm whitespace-pre-wrap">
                  {viewDescription}
                </p>
              </div>
              <div className="mt-8">
                <button
                  onClick={() => setViewDescription(null)}
                  className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-black transition-all active:scale-[0.98] shadow-lg shadow-slate-200"
                >
                  Dismiss Overview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* -----------------------------------------
    FORM MODAL COMPONENT
------------------------------------------ */
const FormModal = ({ mode, section, item, onSave, onClose }) => {
  const [formData, setFormData] = useState(item || {});
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (item) {
      const formatted = { ...item };
      if (formatted.date)
        formatted.date = new Date(formatted.date).toISOString().split("T")[0];
      if (formatted.eventDate)
        formatted.date = new Date(formatted.eventDate)
          .toISOString()
          .split("T")[0];
      if (formatted.openDate)
        formatted.openDate = new Date(formatted.openDate)
          .toISOString()
          .split("T")[0];
      if (formatted.closeDate)
        formatted.closeDate = new Date(formatted.closeDate)
          .toISOString()
          .split("T")[0];
      setFormData(formatted);
    } else {
      setFormData({});
    }
  }, [item]);

  const handleFileChange = async (e, fieldName) => {
    const file = e.target.files[0];
    if (!file) return;

    console.log("Uploading file:", file.name, file.type);

    try {
      setUploading(true);
      const data = new FormData();
      data.append("image", file);

      const res = await axios.post(UPLOAD_URL, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("Upload response:", res.data);
      const imageUrl = `/v1/upload/image/${res.data.imageId}`;
      console.log("Image URL:", imageUrl);

      setFormData((prev) => ({ ...prev, [fieldName]: imageUrl }));
    } catch (err) {
      console.error("Upload error:", err);
      console.error("Error response:", err.response?.data);
      alert(
        "Failed to upload image: " + (err.response?.data?.error || err.message)
      );
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const output = { ...formData };
    if (section === "events") {
      output.eventDate = output.date;
      delete output.date;
    }
    onSave(output);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex justify-center items-center p-4 z-[100] animate-in fade-in duration-300">
      <div className="bg-white max-w-2xl w-full rounded-[32px] shadow-2xl overflow-hidden border border-slate-100 animate-in zoom-in-95 duration-300">
        <div className="flex justify-between items-center border-b border-slate-50 px-8 py-6 bg-slate-50/50">
          <div>
            <h2 className="text-xl font-black text-slate-900 tracking-tight leading-tight">
              {mode === "add" ? "Create New" : "Edit Details"}
            </h2>
            <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mt-0.5">
              {section}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-400 hover:text-slate-600"
          >
            <X size={20} />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-8 space-y-6 max-h-[75vh] overflow-y-auto custom-scrollbar"
        >
          {/* Dynamic Section Fields */}
          {section === "reports" && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Report Type
                  </label>
                  <select
                    value={formData.type || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, type: e.target.value })
                    }
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-bold text-sm"
                    required
                  >
                    <option value="">Select Type</option>
                    <option value="financial">Financial Reports</option>
                    <option value="board-meeting">
                      Board Meeting Outcomes
                    </option>
                    <option value="company">Company Outcomes</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Date
                  </label>
                  <input
                    type="date"
                    value={formData.date || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-bold text-sm"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Report Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. Q3 Financial Statement 2024"
                  value={formData.title || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-bold text-sm"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Short Description
                </label>
                <textarea
                  placeholder="Enter Brief Summary..."
                  value={formData.description || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-sm min-h-[80px]"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Detailed Content
                </label>
                <textarea
                  placeholder="Enter Detailed content..."
                  value={formData.content || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, content: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-sm min-h-[120px]"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Logo
                </label>
                <div className="flex items-center gap-4">
                  <label className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-2xl py-6 hover:bg-slate-50 hover:border-blue-400 transition-all cursor-pointer group">
                    {uploading ? (
                      <Loader2
                        className="animate-spin text-blue-600"
                        size={24}
                      />
                    ) : (
                      <>
                        <Plus
                          className="text-slate-300 group-hover:text-blue-500 mb-1"
                          size={20}
                        />
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                          Upload Image
                        </span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(e, "logoUrl")}
                      className="hidden"
                    />
                  </label>
                  {formData.logoUrl && (
                    <div className="relative group">
                      <img
                        src={`${IMG_BASE_URL}${formData.logoUrl}`}
                        alt="Preview"
                        className="w-20 h-20 object-contain rounded-2xl border border-slate-100 p-2 bg-white"
                        crossOrigin="anonymous"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, logoUrl: "" })
                        }
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {section === "events" && (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Event Name
                </label>
                <input
                  type="text"
                  placeholder="Enter the Company Event Name..."
                  value={formData.eventTitle || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, eventTitle: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-bold text-sm"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Company Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter company name..."
                    value={formData.companyName || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, companyName: e.target.value })
                    }
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-bold text-sm"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Category
                  </label>
                  <select
                    value={formData.eventType || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, eventType: e.target.value })
                    }
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-bold text-sm"
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="Board Meeting">Board Meeting</option>
                    <option value="Conference">Conference</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                   Logo
                </label>
                <div className="flex items-center gap-4">
                  <label className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-2xl py-6 hover:bg-slate-50 hover:border-blue-400 transition-all cursor-pointer group">
                    {uploading ? (
                      <Loader2
                        className="animate-spin text-blue-600"
                        size={24}
                      />
                    ) : (
                      <>
                        <Plus
                          className="text-slate-300 group-hover:text-blue-500 mb-1"
                          size={20}
                        />
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                          Upload Logo
                        </span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(e, "companyLogo")}
                      className="hidden"
                    />
                  </label>
                  {formData.companyLogo && (
                    <img
                      src={`${IMG_BASE_URL}${formData.companyLogo}`}
                      alt="Preview"
                      className="w-20 h-20 object-contain rounded-2xl border border-slate-100 p-2 bg-white"
                    />
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Content
                </label>
                <textarea
                  value={formData.description || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-sm min-h-[80px]"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Date
                </label>
                <input
                  type="date"
                  value={formData.date || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-bold text-sm"
                  required
                />
              </div>
            </div>
          )}

          {section === "ipo" && (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Company Name
                </label>
                <input
                  type="text"
                  placeholder="Company Name"
                  value={formData.companyName || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, companyName: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-bold text-sm"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Market Category
                  </label>
                  <select
                    value={formData.category || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-bold text-sm"
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="Mainline">Mainline</option>
                    <option value="SME">SME</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Offering Status
                  </label>
                  <select
                    value={formData.type || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, type: e.target.value })
                    }
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-bold text-sm"
                    required
                  >
                    <option value="">Select IPO Type</option>
                    <option value="IPO-ongoing">Ongoing IPO</option>
                    <option value="IPO-upcoming">Upcoming IPO</option>
                    <option value="IPO-closed">Closed IPO</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Open Date
                  </label>
                  <input
                    type="date"
                    value={formData.openDate || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, openDate: e.target.value })
                    }
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-bold text-sm"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Closed date
                  </label>
                  <input
                    type="date"
                    value={formData.closeDate || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, closeDate: e.target.value })
                    }
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-bold text-sm"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Action (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Apply Now, View"
                  value={formData.action || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, action: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-bold text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Company Overview
                </label>
                <textarea
                  placeholder="Detailed business summary..."
                  value={formData.description || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-sm min-h-[100px]"
                />
              </div>
            </div>
          )}

          <div className="flex gap-4 pt-4 sticky bottom-0 bg-white pb-2 border-t border-slate-50 mt-8">
            <button
              type="submit"
              disabled={uploading}
              className="flex-1 bg-blue-600 text-white py-3 rounded-2xl flex items-center justify-center gap-2 font-black text-xs uppercase tracking-widest shadow-lg shadow-blue-900/20 hover:bg-blue-700 transition-all active:scale-95"
            >
              {uploading ? (
                <Loader2 className="animate-spin" size={18} />
              ) : (
                <Save size={18} />
              )}{" "}
              {mode === "add" ? "Confirm" : "Save Changes"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-slate-100 text-slate-600 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-200 transition-all active:scale-95"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminDashboard;
