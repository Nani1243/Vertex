import vertexLogo from './assets/vertex-workforce-logo.png';
import AnimatedStat from './AnimatedStat.jsx';
import SiteFooter from './SiteFooter.jsx';
import ThemeToggle from './ThemeToggle.jsx';

function AboutPage({ theme, onToggleTheme, navLinks, solutions, featureHighlights, stats }) {
  return (
    <div className="relative z-10 flex min-h-screen flex-col overflow-x-hidden font-sans text-white antialiased">
      <header className="relative z-10 border-b border-white/10 bg-[#050814]/75 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="/#home" aria-label="Vertex Workforce Solutions home">
            <img
              src={vertexLogo}
              alt="Vertex Workforce Solutions LLC"
              className="block h-auto w-[132px] object-contain sm:w-[208px]"
            />
          </a>
          <nav aria-label="Main navigation" className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            {navLinks.map((item) =>
              item.label === 'About' ? (
                <span key={item.href} aria-current="page" className="font-semibold text-[#00f0ff]">
                  {item.label}
                </span>
              ) : (
                <a
                  key={item.href}
                  className="transition-colors hover:text-[#00f0ff]"
                  href={item.href.startsWith('#') ? `/${item.href}` : item.href}
                >
                  {item.label}
                </a>
              )
            )}
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <a
              href="/contact"
              className="motion-button rounded-full bg-gradient-to-r from-[#00f0ff] to-[#6366f1] px-3 py-2 text-sm font-semibold text-[#050814] transition-opacity hover:opacity-90 sm:px-4"
            >
              Contact
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-20 pt-16 sm:px-6 sm:pt-20 lg:px-8">
        <section className="reveal mx-auto mb-16 max-w-4xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#00f0ff]">
            About Vertex
          </p>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Connecting people with <span className="text-gradient">what’s next.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">
            Vertex Workforce Solutions LLC connects ambitious organizations with exceptional
            technology talent and practical digital consulting. We help teams find the people and
            expertise they need to deliver their next stage of growth.
          </p>
        </section>

        <section className="mb-20 grid gap-6 md:grid-cols-2">
          <article className="motion-card reveal rounded-3xl border border-white/10 bg-[#0a0f24]/75 p-7 backdrop-blur-xl sm:p-9">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#00f0ff]">
              Who we are
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">A workforce partner for technology teams.</h2>
            <p className="mt-4 leading-7 text-slate-300">
              From specialized IT staffing to managed workforce services and cloud consulting, we
              bring talent, delivery, and expertise together around each organization’s goals.
            </p>
          </article>
          <article className="motion-card reveal rounded-3xl border border-white/10 bg-[#0a0f24]/75 p-7 backdrop-blur-xl sm:p-9">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#00f0ff]">
              How we work
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">People first. Clear partnership.</h2>
            <ul className="mt-5 space-y-3 text-slate-300">
              <li className="flex gap-3">
                <span aria-hidden="true" className="text-[#00f0ff]">✓</span>
                <span>Technical screening led by experienced practitioners.</span>
              </li>
              <li className="flex gap-3">
                <span aria-hidden="true" className="text-[#00f0ff]">✓</span>
                <span>Flexible talent and delivery options as needs change.</span>
              </li>
              <li className="flex gap-3">
                <span aria-hidden="true" className="text-[#00f0ff]">✓</span>
                <span>Compliance and communication built into the partnership.</span>
              </li>
            </ul>
          </article>
        </section>

        <section className="mb-20">
          <div className="reveal mb-9 max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#00f0ff]">
              The Vertex difference
            </p>
            <h2 className="text-3xl font-bold sm:text-4xl">Built for speed, precision, and scale.</h2>
            <p className="mt-4 leading-7 text-slate-300">
              Our approach combines technical depth, responsive delivery, and a transparent
              partnership from the first conversation onward.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {featureHighlights.map((feature, index) => (
              <article
                key={feature.badge}
                className="motion-card reveal rounded-2xl border border-white/10 bg-[#0a0f24]/75 p-6 backdrop-blur-xl"
                style={{ '--reveal-delay': `${index * 90}ms` }}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#00f0ff]">
                  {feature.badge}
                </p>
                <h3 className="mt-3 text-xl font-bold leading-snug">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{feature.desc}</p>
                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm text-slate-300">
                  {[feature.point1, feature.point2].map((point) => (
                    <li key={point} className="flex gap-3">
                      <span aria-hidden="true" className="text-[#00f0ff]">✓</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-16 rounded-3xl border border-white/10 bg-[#0a0f24]/75 p-7 backdrop-blur-xl sm:p-10">
          <div className="reveal mb-8 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#00f0ff]">
              Our impact
            </p>
            <h2 className="text-3xl font-bold">Partnerships built to last.</h2>
          </div>
          <div className="grid grid-cols-2 gap-6 text-center lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="reveal space-y-1"
                style={{ '--reveal-delay': `${index * 90}ms` }}
              >
                <p className="text-3xl font-bold text-[#00f0ff] sm:text-4xl">
                  <AnimatedStat value={stat.value} />
                </p>
                <p className="font-semibold">{stat.label}</p>
                <p className="text-xs leading-5 text-slate-400">{stat.sub}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="motion-card reveal flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-[#0a0f24]/75 p-7 backdrop-blur-xl sm:flex-row sm:items-center sm:p-9">
          <div>
            <h2 className="text-2xl font-bold">Let’s build what’s next together.</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Tell us about your goals and we’ll help find the right mix of talent and expertise.
            </p>
          </div>
          <a
            href="/contact"
            className="motion-button inline-flex shrink-0 rounded-full bg-gradient-to-r from-[#00f0ff] to-[#6366f1] px-6 py-3 font-semibold text-[#050814] transition-opacity hover:opacity-90"
          >
            Contact Vertex
          </a>
        </section>
      </main>

      <SiteFooter navLinks={navLinks} solutions={solutions} />
    </div>
  );
}

export default AboutPage;
