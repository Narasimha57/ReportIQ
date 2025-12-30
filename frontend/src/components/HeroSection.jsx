export default function HeroSection() {
  const avatars = [
    { initials: "RV", bg: "bg-blue-400" },
    { initials: "AJ", bg: "bg-orange-400" },
    { initials: "NG", bg: "bg-teal-400" },
    { initials: "GR", bg: "bg-yellow-400" },
  ];

  return (
    <section className="w-full overflow-x-hidden px-4 sm:px-6 md:px-12 lg:px-20 py-10 sm:py-12">
      <div className="flex flex-col lg:flex-row items-start gap-10 sm:gap-12 w-full">
        {/* Left: Hero Content */}
        <div className="flex-1 w-full max-w-full lg:max-w-2xl">
          <h1 className="md:mt-32 mt-12 text-3xl md:text-6xl font-bold leading-tight mb-6 sm:mb-8 tracking-tight">
            <span className="block">Share to others, Learn from others</span>
            <span className="block text-foreground/40 mt-2">—</span>
          </h1>

          {/* Community Section */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-8 sm:mt-12">
            {/* Avatar Stack */}
            <div className="flex -space-x-3">
              {avatars.map((avatar, idx) => (
                <div
                  key={idx}
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full ${avatar.bg} flex items-center justify-center text-white text-xs font-bold border-2 border-background`}
                >
                  {avatar.initials}
                </div>
              ))}
            </div>

            {/* Join Button */}
            <button className="px-5 sm:px-6 py-2 rounded-full border-2 font-semibold text-sm hover:bg-black hover:text-white transition-colors">
              Join Our Community
            </button>
          </div>
        </div>

        {/* Right: Featured Card */}
        <div className="flex-1 w-full max-w-full lg:max-w-xl">
          {/* Featured Image */}
          <div className="mt-16 rounded-2xl overflow-hidden bg-linear-to-br from-teal-400 to-teal-600 md:h-72 h-56 flex items-center justify-center w-full max-w-md mx-auto">
            <img
              src="/professional-working-with-laptop-and-headphones.jpg"
              alt="Featured profile"
              className="w-full h-full object-cover"
            />
          </div>
          <br></br>

          {/* Card Info */}
          <div className="w-full max-w-md mx-auto bg-white rounded-xl p-5 sm:p-6 border border-border shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs uppercase tracking-wide">Logo</p>
                <p className="text-base font-semibold">Title of Company</p>
              </div>
            </div>

            <p className="text-sm text-muted-foreground mb-6">
              Recent Uploaded post
            </p>

            {/* CTA Button */}
            <button className="hover:opacity-90 rounded-3xl border font-semibold text-sm py-2 px-4 items-center justify-center hover:bg-black hover:text-white inline-flex">
              Start to read
              <span>↗</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
