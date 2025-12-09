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
} from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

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

  // ---- Table Header Renderer ----
  const renderTableHeaders = () => {
    if (activeSection === "reports") {
      return (
        <>
          <th className="px-6 py-3 text-left">Type</th>
          <th className="px-6 py-3 text-left">Title</th>
          <th className="px-6 py-3 text-left">Description</th>
          <th className="px-6 py-3 text-left">Date</th>
          <th className="px-6 py-3 text-right">Actions</th>
        </>
      );
    } else if (activeSection === "events") {
      return (
        <>
          <th className="px-6 py-3 text-left">Event Title</th>
          <th className="px-6 py-3 text-left">Company</th>
          <th className="px-6 py-3 text-left">Type</th>
          <th className="px-6 py-3 text-left">Date</th>
          <th className="px-6 py-3 text-right">Actions</th>
        </>
      );
    } else {
      return (
        <>
          <th className="px-6 py-3 text-left">Company Name</th>
          <th className="px-6 py-3 text-left">Category</th>
          <th className="px-6 py-3 text-left">Type</th>
          <th className="px-6 py-3 text-left">Open Date</th>
          <th className="px-6 py-3 text-left">Close Date</th>
          <th className="px-6 py-3 text-right">Actions</th>
        </>
      );
    }
  };

  const renderTableRow = (item) => {
    if (activeSection === "reports") {
      return (
        <>
          <td className="px-6 py-4">{item.type}</td>
          <td className="px-6 py-4">{item.title}</td>
          <td className="px-6 py-4 truncate w-64">{item.description}</td>
          <td className="px-6 py-4">
            {new Date(item.date).toLocaleDateString()}
          </td>
          <td className="px-6 py-4 text-right">
            <button
              onClick={() => handleEdit(item)}
              className="text-blue-600 mr-3"
            >
              <Edit2 size={16} />
            </button>
            <button
              onClick={() => handleDelete(item._id)}
              className="text-red-600"
            >
              <Trash2 size={16} />
            </button>
          </td>
        </>
      );
    } else if (activeSection === "events") {
      return (
        <>
          <td className="px-6 py-4">{item.eventTitle}</td>
          <td className="px-6 py-4">{item.companyName}</td>
          <td className="px-6 py-4">{item.eventType}</td>
          <td className="px-6 py-4">
            {new Date(item.eventDate).toLocaleDateString()}
          </td>
          <td className="px-6 py-4 text-right">
            <button
              onClick={() => handleEdit(item)}
              className="text-blue-600 mr-3"
            >
              <Edit2 size={16} />
            </button>
            <button
              onClick={() => handleDelete(item._id)}
              className="text-red-600"
            >
              <Trash2 size={16} />
            </button>
          </td>
        </>
      );
    } else {
      return (
        <>
          <td className="px-6 py-4">{item.companyName}</td>
          <td className="px-6 py-4">{item.category}</td>
          <td className="px-6 py-4">{item.type}</td>
          <td className="px-6 py-4">
            {new Date(item.openDate).toLocaleDateString()}
          </td>
          <td className="px-6 py-4">
            {new Date(item.closeDate).toLocaleDateString()}
          </td>
          <td className="px-6 py-4 text-right">
            <button
              onClick={() => handleEdit(item)}
              className="text-blue-600 mr-3"
            >
              <Edit2 size={16} />
            </button>
            <button
              onClick={() => handleDelete(item._id)}
              className="text-red-600"
            >
              <Trash2 size={16} />
            </button>
          </td>
        </>
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white shadow-sm border-b px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>

      <div className="max-w-7xl mx-auto p-6 flex gap-6">
        {/* Sidebar */}
        <div className="w-64 bg-white rounded-lg shadow-sm p-4">
          <nav className="space-y-2">
            {Object.entries(sections).map(([key, name]) => (
              <button
                key={key}
                onClick={() => setActiveSection(key)}
                className={`w-full text-left px-4 py-2 rounded-lg ${
                  activeSection === key
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200"
                }`}
              >
                {name}
              </button>
            ))}
          </nav>
        </div>

        {/* Main */}
        <div className="flex-1 bg-white rounded-lg shadow-sm">
          {/* Toolbar */}
          <div className="p-6 flex items-center justify-between border-b">
            <div className="relative w-80">
              <Search className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-10 pr-3 py-2 border rounded-lg"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button
              onClick={handleAdd}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              <Plus size={18} /> Add New
            </button>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            {loading ? (
              <div className="flex justify-center py-10">
                <Loader2 className="animate-spin w-8 h-8 text-blue-600" />
              </div>
            ) : error ? (
              <p className="text-center text-red-600 py-6">{error}</p>
            ) : (
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>{renderTableHeaders()}</tr>
                </thead>
                <tbody>
                  {filteredData.length === 0 ? (
                    <tr>
                      <td
                        colSpan="7"
                        className="text-center py-10 text-gray-500"
                      >
                        No data available
                      </td>
                    </tr>
                  ) : (
                    filteredData.map((item) => (
                      <tr key={item._id} className="border-b hover:bg-gray-50">
                        {renderTableRow(item)}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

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
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50">
      <div className="bg-white max-w-2xl w-full rounded-lg shadow-lg overflow-y-auto max-h-[90vh]">
        <div className="flex justify-between items-center border-b px-6 py-4">
          <h2 className="text-xl font-semibold">
            {mode === "add" ? "Add New" : "Edit"} {section.toUpperCase()}
          </h2>
          <button onClick={onClose}>
            <X size={24} className="text-gray-500 hover:text-gray-700" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Dynamic Section Fields */}
          {section === "reports" && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">Type</label>
                <select
                  value={formData.type || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                  required
                >
                  <option value="">Select Type</option>
                  <option value="financial">Financial Reports</option>
                  <option value="board-meeting">Board Meeting Outcomes</option>
                  <option value="company">Company Outcomes</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Title</label>
                <input
                  type="text"
                  value={formData.title || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Description
                </label>
                <textarea
                  value={formData.description || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                  rows="3"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Content
                </label>
                <textarea
                  value={formData.content || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, content: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                  rows="4"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Logo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange(e, "logoUrl")}
                  className="w-full px-3 py-2 border rounded-lg"
                />
                {formData.logoUrl && (
                  <img
                    src={`${IMG_BASE_URL}${formData.logoUrl}`}
                    alt="Preview"
                    className="mt-2 w-24 h-24 object-cover rounded border"
                    crossOrigin="anonymous"
                  />
                )}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Date</label>
                <input
                  type="date"
                  value={formData.date || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                  required
                />
              </div>
            </>
          )}

          {section === "events" && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Event Title
                </label>
                <input
                  type="text"
                  value={formData.eventTitle || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, eventTitle: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Company Name
                </label>
                <input
                  type="text"
                  value={formData.companyName || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, companyName: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Company Logo
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange(e, "companyLogo")}
                  className="w-full px-3 py-2 border rounded-lg"
                />
                {formData.companyLogo && (
                  <img
                    src={`${IMG_BASE_URL}${formData.companyLogo}`}
                    alt="Preview"
                    className="mt-2 w-24 h-24 object-cover rounded border"
                  />
                )}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Event Type
                </label>
                <select
                  value={formData.eventType || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, eventType: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                  required
                >
                  <option value="">Select Type</option>
                  <option value="Board Meeting">Board Meeting</option>
                  <option value="Conference">Conference</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Description
                </label>
                <textarea
                  value={formData.description || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                  rows="3"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Date</label>
                <input
                  type="date"
                  value={formData.date || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                  required
                />
              </div>
            </>
          )}

          {section === "ipo" && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Company Name
                </label>
                <input
                  type="text"
                  value={formData.companyName || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, companyName: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Category
                </label>
                <select
                  value={formData.category || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Mainline">Mainline</option>
                  <option value="SME">SME</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Type</label>
                <select
                  value={formData.type || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                  required
                >
                  <option value="">Select IPO Type</option>
                  <option value="IPO-ongoing">Current IPO</option>
                  <option value="IPO-upcoming">Upcoming IPO</option>
                  <option value="IPO-closed">Past IPO</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Open Date
                </label>
                <input
                  type="date"
                  value={formData.openDate || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, openDate: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Close Date
                </label>
                <input
                  type="date"
                  value={formData.closeDate || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, closeDate: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Action (Optional)
                </label>
                <input
                  type="text"
                  value={formData.action || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, action: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="e.g., Apply, View Details"
                />
              </div>
            </>
          )}

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              disabled={uploading}
              className="flex-1 bg-blue-600 text-white py-2 rounded-lg flex items-center justify-center gap-2"
            >
              {uploading ? (
                <Loader2 className="animate-spin" size={18} />
              ) : (
                <Save size={18} />
              )}{" "}
              Save
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-300 py-2 rounded-lg"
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
