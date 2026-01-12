export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden from-purple-500 via-pink-500 to-orange-400">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="animate-float absolute -top-40 -right-40 size-80 rounded-full bg-yellow-300 opacity-20 blur-3xl"></div>
        <div className="animate-float-delayed absolute top-1/2 -left-40 size-96 rounded-full bg-blue-300 opacity-20 blur-3xl"></div>
        <div className="animate-pulse-slow absolute right-1/4 bottom-20 size-64 rounded-full bg-green-300 opacity-20 blur-3xl"></div>
      </div>
      {/* Main Content */}
      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-12">
        {/* Hero Section */}
        <div className="mx-auto max-w-5xl text-center">
          {/* Badge */}
          <div className="animate-slide-down mb-8 inline-block">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-6 py-2 text-sm font-medium text-white shadow-lg backdrop-blur-sm transition-transform duration-300 hover:scale-105">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex size-2 rounded-full bg-white"></span>
              </span>
              Welcome to Next.js
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="animate-fade-in mb-6 text-6xl font-black text-white md:text-8xl">
            <span className="animate-gradient inline-block cursor-default bg-gradient-to-r from-white via-yellow-200 to-white bg-[length:200%_auto] bg-clip-text text-transparent transition-transform duration-300 hover:scale-110">
              Build Amazing
            </span>
            <br />
            <span className="inline-block cursor-default transition-transform duration-300 hover:rotate-2">
              Web Apps
            </span>
          </h1>

          {/* Subheading */}
          <p className="animate-fade-in-delay mx-auto mb-12 max-w-2xl text-xl font-medium text-white/90 md:text-2xl">
            Create beautiful, fast, and modern web applications with Next.js,
            React, and Tailwind CSS
          </p>

          {/* CTA Buttons */}
          <div className="animate-slide-up mb-20 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button className="group relative rounded-full bg-white px-8 py-4 text-lg font-bold text-purple-600 shadow-2xl transition-all duration-300 hover:scale-110 hover:-rotate-2 hover:shadow-white/50">
              <span className="relative z-10">Get Started</span>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-yellow-400 to-pink-400 opacity-0 blur transition-opacity duration-300 group-hover:opacity-100"></div>
            </button>
            <button className="rounded-full border-2 border-white/30 bg-white/10 px-8 py-4 text-lg font-bold text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:rotate-2 hover:border-white hover:bg-white/20">
              Learn More
            </button>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
          {/* Card 1 */}
          <div className="group animate-slide-up-delay-1 relative rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-md transition-all duration-500 hover:scale-105 hover:bg-white/20">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-yellow-400/20 to-orange-400/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
            <div className="relative z-10">
              <div className="mb-4 inline-flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 shadow-lg transition-transform duration-300">
                <svg
                  className="size-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="mb-3 text-2xl font-bold text-white">
                Lightning Fast
              </h3>
              <p className="leading-relaxed text-white/80">
                Built for speed with automatic code splitting and optimized
                performance
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group animate-slide-up-delay-2 relative rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-md transition-all duration-500 hover:scale-105 hover:bg-white/20">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-pink-400/20 to-purple-400/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
            <div className="relative z-10">
              <div className="mb-4 inline-flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-400 to-purple-500 shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-12">
                <svg
                  className="size-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                  />
                </svg>
              </div>
              <h3 className="mb-3 text-2xl font-bold text-white">
                Beautiful Design
              </h3>
              <p className="leading-relaxed text-white/80">
                Stunning UI components with Tailwind CSS and modern animations
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group animate-slide-up-delay-3 relative rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-md transition-all duration-500 hover:scale-105 hover:rotate-1 hover:bg-white/20">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-400/20 to-green-400/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
            <div className="relative z-10">
              <div className="mb-4 inline-flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-400 to-green-500 shadow-lg transition-transform duration-300">
                <svg
                  className="size-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="mb-3 text-2xl font-bold text-white">Type Safe</h3>
              <p className="leading-relaxed text-white/80">
                Full TypeScript support for safer and more maintainable code
              </p>
            </div>
          </div>
        </div>

        {/* Floating Stats */}
        <div className="mt-20 flex flex-wrap justify-center gap-8">
          <div className="animate-bounce-slow text-center">
            <div className="mb-2 text-5xl font-black text-white">100+</div>
            <div className="font-medium text-white/80">Components</div>
          </div>
          <div className="animate-bounce-slow animation-delay-100 text-center">
            <div className="mb-2 text-5xl font-black text-white">50K+</div>
            <div className="font-medium text-white/80">Developers</div>
          </div>
          <div className="animate-bounce-slow animation-delay-200 text-center">
            <div className="mb-2 text-5xl font-black text-white">99%</div>
            <div className="font-medium text-white/80">Satisfaction</div>
          </div>
        </div>
      </main>
    </div>
  );
}
