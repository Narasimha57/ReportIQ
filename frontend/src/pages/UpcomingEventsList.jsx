import React, { useState } from "react";
import { Briefcase, Phone, Users } from "lucide-react";

const UpcomingEventsList = () => {
  const [filter, setFilter] = useState("All");

  const events = [
    {
      id: 1,
      date: "2025-11-12",
      type: "Board Meeting",
      title: "Quarterly Strategy Discussion",
      company: "Asterix Labs",
      logo: "https://via.placeholder.com/40x40?text=A",
    },
    {
      id: 2,
      date: "2025-11-14",
      type: "Conference Call",
      title: "Product Launch Updates",
      company: "VectorSoft",
      logo: "https://via.placeholder.com/40x40?text=V",
    },
    {
      id: 3,
      date: "2025-11-18",
      type: "Town Hall",
      title: "Company Vision and Goals",
      company: "Nimbus Cloud",
      logo: "https://via.placeholder.com/40x40?text=N",
    },
  ];

  const filteredEvents =
    filter === "All" ? events : events.filter((e) => e.type === filter);

  const renderIcon = (type) => {
    if (type === "Board Meeting") return <Briefcase className="h-6 w-6 text-emerald-600" />;
    if (type === "Conference Call") return <Phone className="h-6 w-6 text-blue-600" />;
    return <Users className="h-6 w-6 text-amber-600" />;
  };

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h2 className="text-xl font-semibold mb-4 text-center">Upcoming Events</h2>

      {/* Filter Buttons */}
      <div className="flex justify-center gap-2 mb-6 flex-wrap">
        {['All', 'Board Meeting', 'Conference Call', 'Town Hall'].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-3 py-1 rounded-full border text-sm transition ${
              filter === type ? 'bg-black text-white' : 'bg-white text-gray-700'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Events List */}
      <ul className="space-y-3">
        {filteredEvents.map((event) => (
          <li
            key={event.id}
            className="flex justify-between items-center border rounded-xl p-4 bg-white shadow-sm hover:shadow-md transition"
          >
            {/* Left: Date & Type */}
            <div className="flex items-center gap-3">
              <img src={event.logo} alt={`${event.company} logo`} className="w-10 h-10 rounded-full border" />
              <div>
                <p className="text-gray-500 text-sm">{event.date}</p>
                <p className="font-medium text-gray-800">{event.title}</p>
                <p className="text-xs text-gray-600">{event.company} • {event.type}</p>
              </div>
            </div>

            {/* Right: Icon */}
            <div className="p-2 bg-gray-50 rounded-lg">{renderIcon(event.type)}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UpcomingEventsList;
