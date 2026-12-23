import vertexLogo from './assets/vertex-workforce-logo.png';
import SiteFooter from './SiteFooter.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import AnimatedStat from './AnimatedStat.jsx';

function SolutionsPage({ theme, onToggleTheme, navLinks, solutions, featureHighlights, stats }) {
  return (
    <div className="relative z-10 flex min-h-screen flex-col overflow-x-clip font-sans text-white antialiased">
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
            <a className="transition-colors hover:text-[#00f0ff]" href="/#home">Home</a>
            <span aria-current="page" className="font-semibold text-[#00f0ff]">Solutions</span>
            <a className="transition-colors hover:text-[#00f0ff]" href="/expertise">Expertise</a>
            <a className="transition-colors hover:text-[#00f0ff]" href="/about">About</a>
            <a className="transition-colors hover:text-[#00f0ff]" href="/contact">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <a
              href="/contact"
              className="rounded-full bg-gradient-to-r from-[#00f0ff] to-[#6366f1] px-3 py-2 text-sm font-semibold text-[#050814] transition-opacity hover:opacity-90 sm:px-4"
            >
              Contact
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-20 pt-16 sm:px-6 sm:pt-20 lg:px-8">
        <div className="reveal mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#00f0ff]">
            Workforce & technology
          </p>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Solutions built for <span className="text-[#00f0ff]">what’s next.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Precision-matched engineering talent and strategic advisory to accelerate your roadmap
            without slowing delivery.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution, index) => (
            <article
              key={solution.title}
              className="motion-card reveal flex h-full flex-col rounded-3xl border border-white/10 bg-[#0a0f24]/75 p-7 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-8"
              style={{ '--reveal-delay': `${index * 90}ms` }}
            >
              <span className="mb-5 text-sm font-semibold tracking-[0.18em] text-[#00f0ff]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h2 className="text-2xl font-bold leading-snug">{solution.title}</h2>
              <p className="mt-4 flex-grow leading-7 text-slate-300">{solution.desc}</p>
              <ul className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm text-slate-300">
                {solution.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span aria-hidden="true" className="text-[#00f0ff]">✓</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <a
                href="/contact"
                className="motion-button mt-7 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#00f0ff] transition-colors hover:text-white"
              >
                Discuss this solution <span aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>

        <section className="mt-20">
          <div className="reveal mb-9 max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#00f0ff]">
              The Vertex difference
            </p>
            <h2 className="text-3xl font-bold sm:text-4xl">Built around people, pace, and trust.</h2>
            <p className="mt-4 leading-7 text-slate-300">
              Our teams combine focused technical screening, flexible delivery, and hands-on
              partnership to support your goals from the first shortlist through ongoing operations.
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

        <section className="mt-20 rounded-3xl border border-white/10 bg-[#0a0f24]/75 p-7 backdrop-blur-xl sm:p-10">
          <div className="reveal mb-8 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#00f0ff]">
              Our impact
            </p>
            <h2 className="text-3xl font-bold">A record built on long-term partnerships.</h2>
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

        <section className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-[#0a0f24]/75 p-7 backdrop-blur-xl sm:flex-row sm:items-center sm:p-9">
          <div>
            <h2 className="text-2xl font-bold">Need a tailored approach?</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Tell us about your goals and we’ll help find the right mix of talent and expertise.
            </p>
          </div>
          <a
            href="/contact"
            className="motion-button inline-flex shrink-0 rounded-full bg-gradient-to-r from-[#00f0ff] to-[#6366f1] px-6 py-3 font-semibold text-[#050814] transition-opacity hover:opacity-90"
          >
            Request a proposal
          </a>
        </section>
      </main>

      <SiteFooter navLinks={navLinks} solutions={solutions} />
    </div>
  );
}

export default SolutionsPage;
