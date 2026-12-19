import vertexLogo from './assets/vertex-workforce-logo.png';

function SiteFooter({ navLinks, solutions }) {
  return (
    <footer
      className="relative z-10 mt-auto border-t border-white/10 bg-[#050814]/70 px-4 py-10 backdrop-blur-md reveal"
      style={{ paddingBottom: 'calc(2.5rem + env(safe-area-inset-bottom, 0px))' }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.85fr_1.2fr_1fr]">
          <div>
            <a href="/#home" aria-label="Vertex Workforce Solutions LLC home" className="inline-block">
              <img
                src={vertexLogo}
                alt="Vertex Workforce Solutions LLC"
                className="block h-auto w-[168px] object-contain sm:w-[190px]"
              />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">
              Vetted technology talent and workforce services to help ambitious teams build and scale.
            </p>
          </div>

          <nav aria-label="Footer pages">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Pages
            </h2>
            <ul className="flex flex-col items-start gap-3 text-sm text-slate-300">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href.startsWith('#') ? `/${item.href}` : item.href}
                    className="transition-colors hover:text-[#00f0ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00f0ff]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="IT solutions">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              IT Solutions
            </h2>
            <ul className="flex flex-col items-start gap-3 text-sm text-slate-300">
              {solutions.map((solution) => (
                <li key={solution.title}>
                  <a
                    href="/solutions"
                    className="transition-colors hover:text-[#00f0ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00f0ff]"
                  >
                    {solution.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Connect
            </h2>
            <a
              href="/contact"
              className="motion-button mb-4 inline-flex rounded-full bg-gradient-to-r from-[#00f0ff] to-[#6366f1] px-4 py-2 text-sm font-semibold text-[#050814] transition-opacity hover:opacity-90"
            >
              Request an IT proposal
            </a>
            <address className="flex flex-col items-start gap-3 text-sm not-italic text-slate-300">
              <a
                href="tel:9392514940"
                className="transition-colors hover:text-[#00f0ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00f0ff]"
              >
                9392514940
              </a>
              <a
                href="mailto:vertex@vertexwfs.com"
                className="break-all transition-colors hover:text-[#00f0ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00f0ff]"
              >
                vertex@vertexwfs.com
              </a>
              <span className="text-xs text-slate-400">Dedicated support · 24/7</span>
            </address>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Vertex Workforce Solutions LLC. All rights reserved.</span>
          <span>Elite IT Talent & Consulting</span>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
