export default function Footer() {
  const socialLinks = [
    {
      name: "WhatsApp",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      ),
      url: "https://wa.me/YOUR_NUMBER",
      bgColor: "bg-green-500",
      hoverColor: "hover:bg-green-600",
    },
    {
      name: "Instagram",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
      url: "https://instagram.com/YOUR_HANDLE",
      bgColor: "bg-pink-500",
      hoverColor: "hover:bg-pink-600",
    },
    {
      name: "Twitter",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
      url: "https://twitter.com/YOUR_HANDLE",
      bgColor: "bg-blue-400",
      hoverColor: "hover:bg-blue-500",
    },
    {
      name: "Email",
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
      url: "mailto:your.email@example.com",
      bgColor: "bg-red-500",
      hoverColor: "hover:bg-red-600",
    },
    {
      name: "Phone",
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
      ),
      url: "tel:+1234567890",
      bgColor: "bg-blue-600",
      hoverColor: "hover:bg-blue-700",
    },
  ];

  return (
    <footer className="w-full bg-white border-t-2 border-gray-200 py-10 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Logo and About Section */}
          <div className="md:col-span-2 flex flex-col items-center md:items-start">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo_reportIQ.png"
                alt="ReportIQ Logo"
                className="w-16 h-16 object-contain drop-shadow-lg"
              />
              <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-tight bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                  ReportIQ
                </span>
                <span className="text-xs text-gray-600 font-medium -mt-1">
                  Clear data. Better decisions.
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-600 text-center md:text-left leading-relaxed max-w-md mb-4">
              Your trusted platform for comprehensive financial insights,
              real-time IPO tracking, and intelligent market analysis.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3 mt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2.5 ${social.bgColor} ${social.hoverColor} text-white rounded-lg transition-all duration-200 hover:scale-110 hover:shadow-lg transform`}
                  aria-label={social.name}
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Section */}
          <div className="flex flex-col items-start">
            <h3 className="text-base font-bold text-gray-800 mb-4 border-b-2 border-teal-500 pb-2">
              Quick Links
            </h3>
            <div className="flex flex-col gap-2.5 text-sm">
              <a
                href="/financial-reports"
                className="text-gray-600 hover:text-teal-600 transition-colors duration-200 flex items-center gap-2"
              >
                <span className="text-teal-600">→</span> Financial Reports
              </a>
              <a
                href="/ipo"
                className="text-gray-600 hover:text-teal-600 transition-colors duration-200 flex items-center gap-2"
              >
                <span className="text-teal-600">→</span> IPO Dashboard
              </a>
              <a
                href="/upcoming-events-list"
                className="text-gray-600 hover:text-teal-600 transition-colors duration-200 flex items-center gap-2"
              >
                <span className="text-teal-600">→</span> Upcoming Events
              </a>
              <a
                href="/qa"
                className="text-gray-600 hover:text-teal-600 transition-colors duration-200 flex items-center gap-2"
              >
                <span className="text-teal-600">→</span> Q&A
              </a>
            </div>
          </div>

          {/* Resources Section */}
          <div className="flex flex-col items-start">
            <h3 className="text-base font-bold text-gray-800 mb-4 border-b-2 border-blue-500 pb-2">
              Resources
            </h3>
            <div className="flex flex-col gap-2.5 text-sm">
              <a
                href="/company-outcomes"
                className="text-gray-600 hover:text-blue-600 transition-colors duration-200 flex items-center gap-2"
              >
                <span className="text-blue-600">→</span> Company Outcomes
              </a>
              <a
                href="/board-meeting-outcomes"
                className="text-gray-600 hover:text-blue-600 transition-colors duration-200 flex items-center gap-2"
              >
                <span className="text-blue-600">→</span> Board Meetings
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-blue-600 transition-colors duration-200 flex items-center gap-2"
              >
                <span className="text-blue-600">→</span> About Us
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-blue-600 transition-colors duration-200 flex items-center gap-2"
              >
                <span className="text-blue-600">→</span> Contact
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="text-gray-500 text-sm text-center md:text-left">
              © {new Date().getFullYear()} ReportIQ. All rights reserved.
            </p>

            {/* Developer Credit */}
            <div className="text-center md:text-right">
              <p className="text-xs text-gray-500 mb-1">
                Designed & Developed by
              </p>
              <a
                href="https://www.linkedin.com/in/narasimha-g-0667b4243"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-bold transition-all duration-300 hover:scale-105 inline-block text-slate-900 hover:text-slate-600"
                style={{
                  fontFamily: "'Comfortaa', cursive",
                  textShadow: "1px 1px 2px rgba(0,0,0,0.1)",
                }}
              >
                Narasimha Gonela
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
