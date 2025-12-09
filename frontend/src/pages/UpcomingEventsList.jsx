import React, { useState, useEffect } from "react";
import { Briefcase, Phone, Users } from "lucide-react";
import axios from "axios";

const UpcomingEventsList = () => {
  const [filter, setFilter] = useState("All");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/api/eventtypes`
        );
        setEvents(res.data.data || []);
      } catch (err) {
        console.error("Error fetching events:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const filteredEvents =
    filter === "All" ? events : events.filter((e) => e.eventType === filter);

  const renderIcon = (event) => {
    if (event.eventIcon) {
      return (
        <img
          src={`${import.meta.env.VITE_IMG_BASE_URL}${event.eventIcon}`}
          alt="icon"
          className="h-6 w-6 object-contain"
        />
      );
    }
    // Fallback to default icons based on type
    if (event.eventType === "Board Meeting")
      return <Briefcase className="h-6 w-6 text-emerald-600" />;
    if (event.eventType === "Conference")
      return <Phone className="h-6 w-6 text-blue-600" />; // Mapped "Conference" to Phone
    return <Users className="h-6 w-6 text-amber-600" />;
  };

  // Get unique event types for filter
  const eventTypes = ["All", ...new Set(events.map((e) => e.eventType))];

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h2 className="text-xl font-semibold mb-4 text-center">
        Upcoming Events
      </h2>

      {/* Filter Buttons */}
      <div className="flex justify-center gap-2 mb-6 flex-wrap">
        {eventTypes.map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-3 py-1 rounded-full border text-sm transition ${
              filter === type ? "bg-black text-white" : "bg-white text-gray-700"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Events List */}
      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : (
        <ul className="space-y-3">
          {filteredEvents.length === 0 ? (
            <li className="text-center text-gray-500 py-4">No events found</li>
          ) : (
            filteredEvents.map((event) => (
              <li
                key={event._id}
                className="flex justify-between items-center border rounded-xl p-4 bg-white shadow-sm hover:shadow-md transition"
              >
                {/* Left: Date & Type */}
                <div className="flex items-center gap-3">
                  {event.companyLogo ? (
                    <img
                      src={`${import.meta.env.VITE_IMG_BASE_URL}${
                        event.companyLogo
                      }`}
                      alt={`${event.companyName} logo`}
                      className="w-10 h-10 rounded-full border object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full border bg-gray-100 flex items-center justify-center text-gray-400">
                      ?
                    </div>
                  )}
                  <div>
                    <p className="text-gray-500 text-sm">
                      {new Date(event.eventDate).toLocaleDateString()}
                    </p>
                    <p className="font-medium text-gray-800">
                      {event.eventTitle}
                    </p>
                    <p className="text-xs text-gray-600">
                      {event.companyName} • {event.eventType}
                    </p>
                  </div>
                </div>

                {/* Right: Icon */}
                <div className="p-2 bg-gray-50 rounded-lg">
                  {renderIcon(event)}
                </div>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
};

export default UpcomingEventsList;
