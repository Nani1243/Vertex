import { useState } from 'react';
import vertexLogo from './assets/vertex-workforce-logo.png';
import SiteFooter from './SiteFooter.jsx';
import ThemeToggle from './ThemeToggle.jsx';

const MAP_DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=Vertex%20Workforce%20Solutions%20LLC%2C%20Texas%2C%20USA';

const contactFieldClass =
  'w-full rounded-xl border border-white/15 bg-[#050814]/70 px-4 py-3.5 text-white placeholder-slate-500 focus:border-[#00f0ff] focus:outline-none';

function ContactPage({ theme, onToggleTheme, navLinks, solutions }) {
  const [formStatus, setFormStatus] = useState('');

  const handleInquirySubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name');
    const company = formData.get('company') || 'Not provided';
    const email = formData.get('email');
    const topic = formData.get('topic');
    const message = formData.get('message');
    const subject = `Website enquiry from ${name}`;
    const body = [
      `Name: ${name}`,
      `Company: ${company}`,
      `Reply email: ${email}`,
      `Enquiry type: ${topic}`,
      '',
      message,
    ].join('\n');

    setFormStatus(
      'Your email app should open with your enquiry ready. If it does not, email vertex@vertexwfs.com directly.'
    );
    window.location.href = `mailto:vertex@vertexwfs.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="relative z-10 flex min-h-screen flex-col overflow-x-hidden font-sans text-white antialiased">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(circle at 75% 15%, rgba(14,165,233,.15), transparent 38%), radial-gradient(circle at 15% 80%, rgba(99,102,241,.12), transparent 42%)',
        }}
      />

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
            <a className="transition-colors hover:text-[#00f0ff]" href="/solutions">Solutions</a>
            <a className="transition-colors hover:text-[#00f0ff]" href="/#impact">Expertise</a>
            <a className="transition-colors hover:text-[#00f0ff]" href="/#about">About</a>
            <span aria-current="page" className="font-semibold text-[#00f0ff]">Contact</span>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <a
              href="/#home"
              className="rounded-full border border-white/15 px-3 py-2 text-sm text-slate-200 transition-colors hover:border-[#00f0ff]/60 hover:text-[#00f0ff] sm:px-4"
            >
              Back to site
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-7xl flex-1 px-4 pb-20 pt-16 sm:px-6 sm:pt-20 lg:px-8">
        <div className="mb-12 max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#00f0ff]">
            Contact Vertex · Texas, USA
          </p>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Let’s talk about your next <span className="text-[#00f0ff]">IT initiative.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Reach our team for staffing, workforce services, consulting, or support. Send an enquiry
            and we’ll get back to you.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <aside className="space-y-5">
            <section className="rounded-3xl border border-white/10 bg-[#0a0f24]/85 p-6 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-8">
              <h2 className="text-xl font-semibold">Support & enquiries</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Contact us directly, or use the form and we’ll respond to your request.
              </p>
              <div className="mt-6 space-y-5">
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Phone
                  </p>
                  <a
                    href="tel:9392514940"
                    className="text-base text-slate-100 transition-colors hover:text-[#00f0ff]"
                  >
                    9392514940
                  </a>
                </div>
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Email
                  </p>
                  <a
                    href="mailto:vertex@vertexwfs.com"
                    className="break-all text-base text-slate-100 transition-colors hover:text-[#00f0ff]"
                  >
                    vertex@vertexwfs.com
                  </a>
                </div>
                <p className="text-sm text-slate-400">Dedicated support · 24/7</p>
              </div>
            </section>

          </aside>

          <section className="rounded-3xl border border-white/10 bg-[#0a0f24]/85 p-6 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-8 lg:p-10">
            <h2 className="text-2xl font-semibold">Send us an enquiry</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Tell us what you need help with and our team will follow up.
            </p>

            <form onSubmit={handleInquirySubmit} className="mt-7 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-slate-300">
                    Full name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    required
                    className={contactFieldClass}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="contact-company" className="mb-2 block text-sm font-medium text-slate-300">
                    Company <span className="text-slate-500">(optional)</span>
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    autoComplete="organization"
                    className={contactFieldClass}
                    placeholder="Company name"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-slate-300">
                  Work email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className={contactFieldClass}
                  placeholder="you@company.com"
                />
              </div>

              <div>
                <label htmlFor="contact-topic" className="mb-2 block text-sm font-medium text-slate-300">
                  What can we help with?
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  defaultValue="General enquiry"
                  className={contactFieldClass}
                >
                  <option>General enquiry</option>
                  <option>IT staffing & recruiting</option>
                  <option>Managed workforce services</option>
                  <option>Cloud & digital consulting</option>
                  <option>Support</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-slate-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  className={`${contactFieldClass} resize-y`}
                  placeholder="Tell us a little about your request..."
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#00f0ff] to-[#6366f1] px-7 py-4 font-semibold text-[#050814] transition-opacity hover:opacity-90 sm:w-auto"
              >
                Prepare enquiry email
              </button>
              <p aria-live="polite" className="text-xs leading-5 text-slate-400">
                {formStatus ||
                  'Submitting opens your email app with the enquiry addressed to Vertex support.'}
              </p>
            </form>
          </section>
        </div>

        <section className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-[#0a0f24]/85 p-6 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-8">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-semibold">Find us</h2>
              <p className="mt-2 text-sm text-slate-400">
                Search for Vertex Workforce Solutions in Texas on Google Maps.
              </p>
            </div>
            <a
              href={MAP_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[#00f0ff]/40 px-5 py-3 text-sm font-semibold text-[#00f0ff] transition-colors hover:bg-[#00f0ff]/10"
            >
              Open in Google Maps
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <iframe
            title="Google Maps search for Vertex Workforce Solutions in Texas"
            src="https://www.google.com/maps?q=Vertex%20Workforce%20Solutions%20LLC%2C%20Texas%2C%20USA&output=embed"
            className="h-[320px] w-full rounded-2xl border-0 sm:h-[400px] lg:h-[480px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </section>
      </main>

      <SiteFooter navLinks={navLinks} solutions={solutions} />
    </div>
  );
}

export default ContactPage;
