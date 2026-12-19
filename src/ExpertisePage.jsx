import vertexLogo from './assets/vertex-workforce-logo.png';
import SiteFooter from './SiteFooter.jsx';
import ThemeToggle from './ThemeToggle.jsx';

const EXPERTISE_DOMAINS = [
  {
    title: 'Cloud architecture',
    description: 'Plan and modernize environments across leading cloud platforms.',
    skills: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Cloud migration', 'FinOps'],
  },
  {
    title: 'Software engineering',
    description: 'Assess hands-on engineering ability and enterprise architecture experience.',
    skills: ['Full-stack engineering', 'Enterprise architecture', 'Code reviews', 'System design'],
  },
  {
    title: 'Data science & AI',
    description: 'Connect teams with specialists in data science and applied AI/ML.',
    skills: ['Data science', 'AI/ML', 'Machine learning'],
  },
  {
    title: 'Cybersecurity',
    description: 'Support security programs with cyber talent and zero-trust expertise.',
    skills: ['Cybersecurity', 'Zero trust', 'Security governance'],
  },
  {
    title: 'DevOps & platforms',
    description: 'Improve software delivery with automation and modern platform patterns.',
    skills: ['DevOps', 'CI/CD', 'Kubernetes', 'Microservices'],
  },
];

const TALENT_ROLES = [
  'Software engineers',
  'Data scientists',
  'Cybersecurity analysts',
  'Enterprise architects',
  'Cloud architects',
  'AI/ML specialists',
  'DevOps specialists',
];

const ASSESSMENT_FOCUS = [
  {
    title: 'Technical depth',
    description: 'Live architectural reviews and hands-on coding assessments.',
  },
  {
    title: 'Project experience',
    description: 'Verified track records on enterprise technology projects.',
  },
  {
    title: 'Team alignment',
    description: 'Culture-fit conversations led by domain practitioners.',
  },
];

function ExpertisePage({ theme, onToggleTheme, navLinks, solutions }) {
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
              item.label === 'Expertise' ? (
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
            Our expertise
          </p>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Technical expertise for <span className="text-gradient">complex challenges.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">
            Explore the technology disciplines and specialist roles Vertex supports, from cloud
            architecture and software engineering to data, security, and modern delivery.
          </p>
        </section>

        <section className="mb-20">
          <div className="reveal mb-9 max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#00f0ff]">
              Technical domains
            </p>
            <h2 className="text-3xl font-bold sm:text-4xl">Expertise across the technology stack.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {EXPERTISE_DOMAINS.map((domain, index) => (
              <article
                key={domain.title}
                className="motion-card reveal flex h-full flex-col rounded-3xl border border-white/10 bg-[#0a0f24]/75 p-7 backdrop-blur-xl sm:p-8"
                style={{ '--reveal-delay': `${index * 90}ms` }}
              >
                <span className="mb-5 text-sm font-semibold tracking-[0.18em] text-[#00f0ff]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="text-2xl font-bold leading-snug">{domain.title}</h3>
                <p className="mt-4 leading-7 text-slate-300">{domain.description}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {domain.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-20 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="reveal max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#00f0ff]">
              Talent focus
            </p>
            <h2 className="text-3xl font-bold sm:text-4xl">Specialists for the work that matters.</h2>
            <p className="mt-4 leading-7 text-slate-300">
              We work with technical roles across engineering, cloud, data, and security, matching
              each search to the team’s delivery needs.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {TALENT_ROLES.map((role, index) => (
              <li
                key={role}
                className="motion-card reveal flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0a0f24]/75 p-4 backdrop-blur-xl"
                style={{ '--reveal-delay': `${index * 60}ms` }}
              >
                <span aria-hidden="true" className="text-[#00f0ff]">↗</span>
                <span className="font-medium">{role}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-16">
          <div className="reveal mb-8 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#00f0ff]">
              Technical evaluation
            </p>
            <h2 className="text-3xl font-bold">A thoughtful match starts with technical fit.</h2>
            <p className="mt-4 leading-7 text-slate-300">
              Our vetting approach looks beyond a résumé to understand how candidates think,
              build, and work with a team.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {ASSESSMENT_FOCUS.map((focus, index) => (
              <article
                key={focus.title}
                className="motion-card reveal rounded-2xl border border-white/10 bg-[#0a0f24]/75 p-6 backdrop-blur-xl"
                style={{ '--reveal-delay': `${index * 90}ms` }}
              >
                <h3 className="text-lg font-bold">{focus.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{focus.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="motion-card reveal flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-[#0a0f24]/75 p-7 backdrop-blur-xl sm:flex-row sm:items-center sm:p-9">
          <div>
            <h2 className="text-2xl font-bold">Let’s put the right expertise to work.</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Share what you’re building and we’ll help identify the right next step.
            </p>
          </div>
          <a
            href="/contact"
            className="motion-button inline-flex shrink-0 rounded-full bg-gradient-to-r from-[#00f0ff] to-[#6366f1] px-6 py-3 font-semibold text-[#050814] transition-opacity hover:opacity-90"
          >
            Talk to our team
          </a>
        </section>
      </main>

      <SiteFooter navLinks={navLinks} solutions={solutions} />
    </div>
  );
}

export default ExpertisePage;
