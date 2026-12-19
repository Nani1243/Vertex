import React, { useEffect, useState } from 'react';
import vertexLogo from './assets/vertex-workforce-logo.png';
import AboutPage from './AboutPage.jsx';
import ContactPage from './ContactPage.jsx';
import ExpertisePage from './ExpertisePage.jsx';
import SolutionsPage from './SolutionsPage.jsx';
import SiteFooter from './SiteFooter.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import AnimatedStat from './AnimatedStat.jsx';

// Feature tab content data for the "Why Vertex" interactive section.
const FEATURE_TABS = {
  vetting: {
    badge: 'Quality assurance',
    title: 'Only the top 5% reach your desk',
    desc: 'Every candidate completes live architectural reviews, hands-on coding assessments, and culture-fit interviews led by domain practitioners.',
    point1: 'Practitioner-led technical interviews',
    point2: 'Verified enterprise project track records',
  },
  agility: {
    badge: 'Speed & scalability',
    title: 'Scale engineering pods on demand',
    desc: 'Whether you need one principal cloud architect tomorrow or a full agile squad next month, our talent network grows with your milestones.',
    point1: '48-hour initial shortlist turnaround',
    point2: 'Onshore, nearshore & remote options',
  },
  partnership: {
    badge: 'Trust & governance',
    title: 'Full compliance without the overhead',
    desc: 'We handle multi-state payroll, background checks, insurance, and SLA tracking with complete pricing transparency.',
    point1: 'No hidden fees or long-term lock-ins',
    point2: 'Dedicated success partner from day one',
  },
};

const SOLUTIONS = [
  {
    title: 'IT staffing & recruiting',
    desc: 'Source vetted software engineers, data scientists, cybersecurity analysts, and enterprise architects for contract, contract-to-hire, or direct placement.',
    points: [
      'Technical screening by senior engineers',
      '48-hour curated candidate shortlists',
      'Full-stack, AI/ML & DevOps specialists',
    ],
  },
  {
    title: 'Managed workforce services',
    desc: 'Streamline contingent labor with end-to-end compliance, onboarding, payroll administration, and SLA-driven delivery pods.',
    points: [
      'Seamless onboarding & compliance',
      'Dedicated account & delivery managers',
      'Flexible scaling for seasonal surges',
    ],
  },
  {
    title: 'Cloud & digital consulting',
    desc: 'Modernize legacy infrastructure with multi-cloud architectures, automated CI/CD pipelines, and roadmaps across AWS, Azure, and GCP.',
    points: [
      'Cloud migration & FinOps optimization',
      'Zero-trust security & governance',
      'Kubernetes & microservices architecture',
    ],
  },
];

const STATS = [
  { value: '500+', label: 'IT placements', sub: 'Fortune 500 & startups' },
  { value: '98%', label: 'Client retention', sub: 'Long-term enterprise trust' },
  { value: '10+', label: 'Years of experience', sub: 'Deep technical market insight' },
  { value: '24/7', label: 'Dedicated support', sub: 'Global delivery coverage' },
];

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '/solutions', label: 'Solutions' },
  { href: '/expertise', label: 'Expertise' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

function ensureFontsLoaded() {
  if (!document.querySelector('link[data-vertex-fonts="true"]')) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.dataset.vertexFonts = 'true';
    link.href =
      'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap';
    document.head.appendChild(link);
  }
}

function SiteBackground() {
  return <div aria-hidden="true" className="site-background" />;
}

function PageLoadingOverlay() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.documentElement.classList.add('page-loading');
    const timeoutId = window.setTimeout(() => {
      document.documentElement.classList.remove('page-loading');
      setIsLoading(false);
    }, 900);
    return () => {
      window.clearTimeout(timeoutId);
      document.documentElement.classList.remove('page-loading');
    };
  }, []);

  if (!isLoading) return null;

  return (
    <div className="page-loading-overlay" role="status" aria-label="Loading page">
      <div className="page-loader-content">
        <img className="page-loader-logo" src={vertexLogo} alt="" />
        <span className="page-loader-spinner" aria-hidden="true" />
        <p className="page-loader-label">Preparing your experience...</p>
        <div className="page-loader-track" aria-hidden="true">
          <span />
        </div>
      </div>
    </div>
  );
}

// Top navigation bar with responsive mobile drawer.
function Navbar({ mobileMenuOpen, onToggleMobile, onCloseMobile, theme, onToggleTheme }) {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 bg-[#050814]/70 backdrop-blur-xl border-b border-white/[0.08]"
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#home" onClick={onCloseMobile} className="flex items-center gap-3">
            <img
              src={vertexLogo}
              alt="Vertex Workforce Solutions LLC"
              className="block h-auto w-[168px] object-contain sm:w-[208px] md:w-[220px]"
            />
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            {NAV_LINKS.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-[#00f0ff] transition-colors">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <a
              href="/contact"
              className="hidden sm:inline-flex px-5 py-2.5 rounded-full text-sm font-semibold bg-gradient-to-r from-[#00f0ff] to-[#6366f1] text-[#050814] hover:opacity-95 transition-opacity"
            >
              Partner with us
            </a>
            <button
              type="button"
              onClick={onToggleMobile}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2.5 rounded-xl border border-white/10 text-slate-200 hover:border-[#00f0ff]/50 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#050814]/95">
          <div className="px-4 py-4 space-y-2 text-slate-200">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={onCloseMobile}
                className="block px-4 py-2.5 rounded-xl hover:bg-white/5 hover:text-[#00f0ff] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

// Root application component.
function HomePage({ theme, onToggleTheme }) {
  const [activeTab, setActiveTab] = useState('vetting');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    ensureFontsLoaded();
  }, []);

  const currentFeature = FEATURE_TABS[activeTab] || FEATURE_TABS.vetting;
  const glassCardClass =
    'bg-[#0a0f24]/50 backdrop-blur-xl border border-white/[0.09] shadow-[0_8px_32px_rgba(0,0,0,0.37)] transition-all duration-300 hover:-translate-y-1 hover:border-[#00f0ff]/40 hover:shadow-[0_12px_40px_rgba(0,240,255,0.14)] hover:bg-[#0c1430]/65';

  return (
    <div
      className="min-h-screen bg-[#050814] text-white font-sans antialiased overflow-x-hidden selection:bg-[#00f0ff]/30 selection:text-[#00f0ff]"
    >
      <SiteBackground />
      <PageLoadingOverlay />
      <style>{`
        :root { color-scheme: dark; }
        *, *::before, *::after { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #050814; }
        ::-webkit-scrollbar-thumb { background: linear-gradient(180deg, #00f0ff, #6366f1); border-radius: 4px; }
        @keyframes scrollWheel {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(10px); opacity: 0; }
        }
        .scroll-wheel { animation: scrollWheel 1.6s infinite ease-in-out; }
        @media (prefers-reduced-motion: reduce) {
          .scroll-wheel { animation: none; }
        }
      `}</style>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar
          mobileMenuOpen={mobileMenuOpen}
          onToggleMobile={() => setMobileMenuOpen((prev) => !prev)}
          onCloseMobile={() => setMobileMenuOpen(false)}
          theme={theme}
          onToggleTheme={onToggleTheme}
        />

        {/* Hero Section */}
        <section id="home" className="relative min-h-screen flex flex-col justify-center items-center text-center px-4 pt-24 pb-16">
          <div className="hero-enter max-w-5xl mx-auto">
            <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full ${glassCardClass} text-xs sm:text-sm font-medium text-[#00f0ff] mb-8`}>
              <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-pulse" />
              Next-generation IT staffing & digital consulting
            </div>
            <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.08] mb-6">
              Connecting <span className="text-gradient">elite IT talent</span>
              <br className="hidden sm:block" /> with next-gen enterprises
            </h1>
            <p className="max-w-2xl mx-auto text-base sm:text-lg lg:text-xl text-slate-200 leading-relaxed mb-10 font-light">
              Vertex Workforce Solutions LLC bridges the gap between ambitious organizations and top-tier technology specialists, powering scalable engineering, cloud transformation, and resilient digital operations.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/solutions"
                className="motion-button w-full sm:w-auto px-8 py-4 rounded-full font-semibold text-[#050814] bg-gradient-to-r from-[#00f0ff] to-[#6366f1] hover:opacity-95 transition-opacity"
              >
                Explore solutions
              </a>
              <a href="/contact" className={`w-full sm:w-auto px-8 py-4 rounded-full font-semibold ${glassCardClass}`}>
                Hire talent
              </a>
            </div>
          </div>

          <a
            href="#impact"
            className="mt-12 flex flex-col items-center gap-2 text-slate-300 hover:text-[#00f0ff] transition-colors"
          >
            <span className="text-[11px] uppercase tracking-[0.25em] font-medium">Scroll</span>
            <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
              <div className="w-1 h-2 bg-[#00f0ff] rounded-full scroll-wheel" />
            </div>
          </a>
        </section>

        {/* Impact Stats Section */}
        <section id="impact" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className={`${glassCardClass} rounded-3xl p-8 sm:p-12`}>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                {STATS.map((stat, index) => (
                  <div
                    key={stat.label}
                    className="reveal"
                    style={{ '--reveal-delay': `${index * 90}ms` }}
                  >
                    <AnimatedStat
                      value={stat.value}
                      className="font-display font-bold text-4xl sm:text-5xl text-gradient"
                    />
                    <div className="text-slate-200 font-medium">{stat.label}</div>
                    <div className="text-xs text-slate-400">{stat.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Home capabilities overview */}
        <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-3xl text-center reveal">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#00f0ff]">
                What we do
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">
                Talent and technology <span className="text-gradient">for every stage.</span>
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-300 sm:text-lg">
                From finding specialized people to modernizing cloud platforms, explore the ways
                Vertex can help your organization move forward.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {SOLUTIONS.map((solution, index) => (
                <article
                  key={solution.title}
                  className={`${glassCardClass} motion-card reveal flex h-full flex-col rounded-3xl p-7 sm:p-8`}
                  style={{ '--reveal-delay': `${index * 90}ms` }}
                >
                  <span className="mb-4 text-sm font-semibold tracking-[0.18em] text-[#00f0ff]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-xl font-bold sm:text-2xl">{solution.title}</h3>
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
                    href="/solutions"
                    className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#00f0ff] transition-colors hover:text-white"
                  >
                    Explore this solution <span aria-hidden="true">→</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* About Interactive Tabs Section */}
        <section id="why-vertex" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5 space-y-6 reveal">
                <span className="text-[#00f0ff] font-display text-sm uppercase tracking-[0.2em] font-semibold">
                  Why Vertex
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight">
                  Built for speed, <span className="text-gradient">precision & scale</span>
                </h2>
                <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light">
                  Technology transformations succeed or fail based on the people driving them. We remove hiring friction by pairing deep technical vetting with agile workforce strategies.
                </p>
                <div className="space-y-3 pt-2">
                  {[
                    { key: 'vetting', label: 'Multi-stage technical vetting' },
                    { key: 'agility', label: 'Agile global delivery model' },
                    { key: 'partnership', label: 'Transparent partnership & compliance' },
                  ].map((tab) => {
                    const isActive = activeTab === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setActiveTab(tab.key)}
                        className={`w-full text-left px-5 py-4 rounded-2xl border font-display font-semibold cursor-pointer transition-colors ${
                          isActive
                            ? 'bg-[#00f0ff]/10 border-[#00f0ff]/55 text-white'
                            : 'border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-7 reveal">
                <div
                  key={activeTab}
                  className={`${glassCardClass} feature-panel-enter rounded-3xl p-8 sm:p-10 min-h-[340px] flex flex-col justify-center`}
                >
                  <div className="inline-flex w-fit px-3.5 py-1 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/30 text-[#00f0ff] text-xs font-semibold uppercase tracking-wider mb-5">
                    {currentFeature.badge}
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl mb-4">{currentFeature.title}</h3>
                  <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-6 font-light">
                    {currentFeature.desc}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10 text-sm text-slate-200">
                    <span>{currentFeature.point1}</span>
                    <span>{currentFeature.point2}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <SiteFooter navLinks={NAV_LINKS} solutions={SOLUTIONS} />
      </div>

    </div>
  );
}

function ContactRoute({ theme, onToggleTheme }) {
  return (
    <div className="min-h-screen bg-[#050814]">
      <SiteBackground />
      <PageLoadingOverlay />
      <ContactPage
        theme={theme}
        onToggleTheme={onToggleTheme}
        navLinks={NAV_LINKS}
        solutions={SOLUTIONS}
      />
    </div>
  );
}

function SolutionsRoute({ theme, onToggleTheme }) {
  return (
    <div className="min-h-screen bg-[#050814]">
      <SiteBackground />
      <PageLoadingOverlay />
      <SolutionsPage
        theme={theme}
        onToggleTheme={onToggleTheme}
        navLinks={NAV_LINKS}
        solutions={SOLUTIONS}
        featureHighlights={Object.values(FEATURE_TABS)}
        stats={STATS}
      />
    </div>
  );
}

function AboutRoute({ theme, onToggleTheme }) {
  return (
    <div className="min-h-screen bg-[#050814]">
      <SiteBackground />
      <PageLoadingOverlay />
      <AboutPage
        theme={theme}
        onToggleTheme={onToggleTheme}
        navLinks={NAV_LINKS}
        solutions={SOLUTIONS}
        featureHighlights={Object.values(FEATURE_TABS)}
        stats={STATS}
      />
    </div>
  );
}

function ExpertiseRoute({ theme, onToggleTheme }) {
  return (
    <div className="min-h-screen bg-[#050814]">
      <SiteBackground />
      <PageLoadingOverlay />
      <ExpertisePage
        theme={theme}
        onToggleTheme={onToggleTheme}
        navLinks={NAV_LINKS}
        solutions={SOLUTIONS}
      />
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() =>
    window.localStorage.getItem('vertex-theme') === 'light' ? 'light' : 'dark'
  );
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('vertex-theme', theme);
  }, [theme]);

  const onToggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'));
  };
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal'));
    if (!elements.length) return undefined;

    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      elements.forEach((element) => element.classList.add('active'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [path]);

  if (path === '/contact') return <ContactRoute theme={theme} onToggleTheme={onToggleTheme} />;
  if (path === '/solutions') return <SolutionsRoute theme={theme} onToggleTheme={onToggleTheme} />;
  if (path === '/about' || path === '/about-us') {
    return <AboutRoute theme={theme} onToggleTheme={onToggleTheme} />;
  }
  if (path === '/expertise') return <ExpertiseRoute theme={theme} onToggleTheme={onToggleTheme} />;
  return <HomePage theme={theme} onToggleTheme={onToggleTheme} />;
}