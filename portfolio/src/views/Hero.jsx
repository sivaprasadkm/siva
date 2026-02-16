import { personalInfo, contactInfo } from "../models/portfolioData";

const stackBadges = ["React", "Node.js", "MongoDB"];

export default function Hero() {
  return (
    <section id="home" className="relative isolate py-8 sm:py-10 lg:py-14">
      <div className="pointer-events-none absolute -left-24 top-8 h-44 w-44 rounded-full bg-blue-500/20 blur-3xl dark:bg-blue-500/30" />
      <div className="pointer-events-none absolute -right-28 bottom-8 h-52 w-52 rounded-full bg-indigo-500/15 blur-3xl dark:bg-indigo-500/30" />

      <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-emerald-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
            Available for opportunities
          </p>

          <p className="mt-6 text-4xl font-semibold leading-none text-slate-600 dark:text-slate-300 sm:text-5xl">Hi, I&apos;m</p>
          <h1 className="mt-2 text-5xl font-black leading-[0.95] tracking-tight text-slate-900 dark:text-white sm:text-7xl">
            {personalInfo.name}
          </h1>

          <h2 className="mt-4 text-3xl font-extrabold text-slate-800 dark:text-slate-100 sm:text-4xl">{personalInfo.role}</h2>

          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-slate-600 dark:text-slate-300">{personalInfo.intro}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:-translate-y-0.5 hover:from-indigo-400 hover:to-blue-500" href="#projects">
              Explore Projects
            </a>
            <a
              className="inline-flex items-center justify-center rounded-xl border border-blue-500 px-6 py-3 text-base font-semibold text-blue-700 transition hover:bg-blue-50 dark:border-cyan-400/60 dark:text-cyan-300 dark:hover:bg-cyan-500/10"
              href="#contact"
            >
              Let&apos;s Connect
            </a>
          </div>

          <div className="mt-8 flex items-center gap-5">
            <a href={contactInfo.github.url} target="_blank" rel="noreferrer" className="text-slate-500 transition hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200" aria-label="GitHub">
              <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12a12 12 0 0 0 8.2 11.39c.6.11.8-.26.8-.58v-2.03c-3.34.73-4.03-1.41-4.03-1.41-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.45 11.45 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.19.69.8.58A12 12 0 0 0 24 12C24 5.37 18.63 0 12 0z"/></svg>
            </a>
            <a href={contactInfo.Linkedin.url} target="_blank" rel="noreferrer" className="text-slate-500 transition hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200" aria-label="LinkedIn">
              <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24"><path d="M20.45 20.45H16.9v-5.57c0-1.33-.48-2.24-1.99-2.24-1.08 0-1.72.73-2 1.42-.1.25-.13.6-.13.95v5.44H9.22s.05-8.74 0-9.65h3.56v1.36c.42-.65 1.18-1.58 2.88-1.58 2.1 0 3.68 1.37 3.68 4.33v5.54zM5.34 9.43c-1.14 0-1.92-.76-1.92-1.71 0-.95.77-1.71 1.95-1.71 1.19 0 1.92.76 1.92 1.71 0 .95-.73 1.71-1.95 1.71zm1.58 11.02H3.76V9.8h3.16v10.65zM22.23 0H1.77A1.77 1.77 0 0 0 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0z"/></svg>
            </a>
            <a href={`mailto:${contactInfo.email}`} className="text-slate-500 transition hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200" aria-label="Email">
              <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 0 0 2.22 0L21 8M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z" /></svg>
            </a>
          </div>
        </div>

        <div className="hidden lg:flex items-center justify-center">
          <div className="relative h-[28rem] w-[28rem]">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-400/25 to-indigo-500/25 blur-xl dark:from-blue-500/25 dark:to-indigo-500/30" />
            <div className="absolute inset-1 rounded-full border border-white/60 dark:border-slate-700/70" />
            <div className="absolute inset-5 rounded-full border border-white/50 dark:border-slate-700/40" />
            <div className="absolute inset-10 rounded-full bg-gradient-to-br from-blue-500/15 to-indigo-500/15 blur-2xl" />
            <img
              src="https://avatar.vercel.sh/sivaprasad?size=360"
              alt={personalInfo.name}
              className="absolute inset-16 h-[20rem] w-[20rem] rounded-full border border-white/70 object-cover shadow-2xl shadow-indigo-900/20 dark:border-slate-600/70 dark:shadow-black/40"
            />

            <div className="absolute right-0 top-16 rounded-2xl border border-white/70 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-lg shadow-slate-900/10 backdrop-blur dark:border-slate-700/70 dark:bg-slate-900/65 dark:text-slate-200">
              {stackBadges[0]}
            </div>
            <div className="absolute -left-8 top-1/2 rounded-2xl border border-white/70 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-lg shadow-slate-900/10 backdrop-blur dark:border-slate-700/70 dark:bg-slate-900/65 dark:text-slate-200">
              {stackBadges[1]}
            </div>
            <div className="absolute bottom-10 right-8 rounded-2xl border border-white/70 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-lg shadow-slate-900/10 backdrop-blur dark:border-slate-700/70 dark:bg-slate-900/65 dark:text-slate-200">
              {stackBadges[2]}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
