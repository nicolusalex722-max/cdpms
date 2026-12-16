export default function Home() {
  return (
    <div className="light min-h-screen bg-white font-sans">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-green-50 via-white to-white">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-5" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-green-800 text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              Community Development Performance Management System
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-green-950 tracking-tight mb-6">
              Empowering Communities Through
              <br />
              <span className="text-green-700">Transparent Performance Management</span>
            </h1>
            <p className="text-lg sm:text-xl text-green-700 mb-10 max-w-2xl mx-auto leading-relaxed">
              CDPMS is a comprehensive platform for planning, tracking, and evaluating community development
              activities across Tanzania. Built for government officers, supervisors, and stakeholders to
              drive accountable and measurable impact.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-base font-semibold text-white bg-green-700 rounded-lg hover:bg-green-800 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
              >
                Access Dashboard
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-base font-semibold text-green-700 bg-green-50 rounded-lg hover:bg-green-100 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" aria-hidden="true" />
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-green-950 mb-4">
              Core Capabilities
            </h2>
            <p className="text-lg text-green-700">
              Everything you need to manage community development performance effectively.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <article className="group p-6 bg-white border border-green-100 rounded-xl hover:border-green-300 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-200 transition-colors">
                <svg className="w-6 h-6 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-green-950 mb-2">Activity Planning</h3>
              <p className="text-green-700 leading-relaxed">
                Create and manage quarterly activity plans with clear objectives, timelines, and assigned officers.
                Align activities with national development goals and budget allocations.
              </p>
            </article>

            {/* Feature 2 */}
            <article className="group p-6 bg-white border border-green-100 rounded-xl hover:border-green-300 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-200 transition-colors">
                <svg className="w-6 h-6 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-green-950 mb-2">Progress Tracking</h3>
              <p className="text-green-700 leading-relaxed">
                Real-time monitoring of activity progress with visual indicators, milestone tracking,
                and automated deadline alerts to keep projects on schedule.
              </p>
            </article>

            {/* Feature 3 */}
            <article className="group p-6 bg-white border border-green-100 rounded-xl hover:border-green-300 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-200 transition-colors">
                <svg className="w-6 h-6 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-green-950 mb-2">Performance Analytics</h3>
              <p className="text-green-700 leading-relaxed">
                Comprehensive dashboards with charts, rankings, and quarterly reports. Compare performance
                across officers, departments, and regions with exportable data.
              </p>
            </article>

            {/* Feature 4 */}
            <article className="group p-6 bg-white border border-green-100 rounded-xl hover:border-green-300 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-200 transition-colors">
                <svg className="w-6 h-6 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-green-950 mb-2">Evidence Management</h3>
              <p className="text-green-700 leading-relaxed">
                Secure upload and organization of supporting documents, photos, and reports.
                Version control and approval workflows ensure data integrity.
              </p>
            </article>

            {/* Feature 5 */}
            <article className="group p-6 bg-white border border-green-100 rounded-xl hover:border-green-300 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-200 transition-colors">
                <svg className="w-6 h-6 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-green-950 mb-2">Role-Based Access</h3>
              <p className="text-green-700 leading-relaxed">
                Granular permissions for officers, supervisors, and administrators. Approval chains
                and audit trails maintain accountability at every level.
              </p>
            </article>

            {/* Feature 6 */}
            <article className="group p-6 bg-white border border-green-100 rounded-xl hover:border-green-300 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-200 transition-colors">
                <svg className="w-6 h-6 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-green-950 mb-2">Automated Reporting</h3>
              <p className="text-green-700 leading-relaxed">
                Generate quarterly and annual reports automatically with customizable templates.
                Export to PDF, Excel, or share directly with stakeholders.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-6">
              <div className="text-4xl sm:text-5xl font-bold text-green-800 mb-2">500+</div>
              <div className="text-green-700 font-medium">Active Officers</div>
            </div>
            <div className="p-6">
              <div className="text-4xl sm:text-5xl font-bold text-green-800 mb-2">1,200+</div>
              <div className="text-green-700 font-medium">Activities Tracked</div>
            </div>
            <div className="p-6">
              <div className="text-4xl sm:text-5xl font-bold text-green-800 mb-2">95%</div>
              <div className="text-green-700 font-medium">On-Time Completion</div>
            </div>
            <div className="p-6">
              <div className="text-4xl sm:text-5xl font-bold text-green-800 mb-2">26</div>
              <div className="text-green-700 font-medium">Regions Covered</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-green-700 rounded-2xl p-8 sm:p-12 md:p-16 text-center text-white">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Transform Your Community Development?</h2>
            <p className="text-green-100 text-lg mb-8 max-w-2xl mx-auto">
              Join hundreds of officers already using CDPMS to deliver measurable impact across Tanzania.
            </p>
            <a
              href="/dashboard"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-base font-semibold text-green-700 bg-white rounded-lg hover:bg-green-50 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-green-700"
            >
              Get Started Now
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-950 text-green-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <svg className="w-8 h-8 text-green-300" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
                <span className="text-xl font-bold">CDPMS</span>
              </div>
              <p className="text-green-300 max-w-md">
                Community Development Performance Management System — Empowering transparent,
                accountable, and measurable community development across Tanzania.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-green-300">
                <li><a href="/dashboard" className="hover:text-white transition-colors">Dashboard</a></li>
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-green-300">
                <li><a href="#" className="hover:text-white transition-colors">User Guide</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Release Notes</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Community Forum</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-green-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-green-400 text-sm">
              © 2025 CDPMS. Built for the United Republic of Tanzania.
            </p>
            <div className="flex items-center gap-6 text-green-400 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Accessibility</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
