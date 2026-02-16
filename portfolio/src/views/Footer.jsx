import { personalInfo, contactInfo } from "../models/portfolioData";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-slate-200/80 bg-gradient-to-b from-slate-100 to-blue-50 pt-12 pb-6 dark:border-slate-800/80 dark:bg-none dark:bg-[#040a1d]">
      <div className="pointer-events-none absolute -left-16 top-0 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-500/15" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-56 w-56 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-500/15" />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mb-8 grid gap-8 md:grid-cols-4">
          <div className="col-span-1">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">SIVAPRASAD.</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Building the future of the web with passion and precision.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">Quick Links</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#home" className="text-slate-600 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-cyan-300">Home</a></li>
              <li><a href="#about" className="text-slate-600 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-cyan-300">About</a></li>
              <li><a href="#skills" className="text-slate-600 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-cyan-300">Skills</a></li>
              <li><a href="#projects" className="text-slate-600 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-cyan-300">Projects</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">Explore</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#about" className="text-slate-600 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-cyan-300">Experience</a></li>
              <li><a href="#contact" className="text-slate-600 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-cyan-300">Contact</a></li>
              <li><a href={contactInfo.github.url} target="_blank" rel="noreferrer" className="text-slate-600 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-cyan-300">GitHub</a></li>
              <li><a href={contactInfo.Linkedin.url} target="_blank" rel="noreferrer" className="text-slate-600 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-cyan-300">LinkedIn</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">Socials</h4>
            <div className="mt-4 flex gap-4">
              <a
                href={contactInfo.github.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-slate-300 bg-white/80 p-2.5 text-slate-600 transition hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-400 dark:hover:border-cyan-400 dark:hover:bg-cyan-950/20 dark:hover:text-cyan-300"
                aria-label="GitHub"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href={contactInfo.Linkedin.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-slate-300 bg-white/80 p-2.5 text-slate-600 transition hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-400 dark:hover:border-cyan-400 dark:hover:bg-cyan-950/20 dark:hover:text-cyan-300"
                aria-label="LinkedIn"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.05-8.736 0-9.646h3.554v1.364c.425-.654 1.185-1.586 2.882-1.586 2.105 0 3.684 1.375 3.684 4.331v5.537zM5.337 9.433c-1.144 0-1.915-.759-1.915-1.71 0-.955.77-1.71 1.954-1.71 1.185 0 1.915.755 1.915 1.71 0 .951-.73 1.71-1.954 1.71zm1.575 11.019H3.762V9.806h3.15v10.646zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                </svg>
              </a>
              <a
                href={`mailto:${contactInfo.email}`}
                className="rounded-lg border border-slate-300 bg-white/80 p-2.5 text-slate-600 transition hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-400 dark:hover:border-cyan-400 dark:hover:bg-cyan-950/20 dark:hover:text-cyan-300"
                aria-label="Email"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="my-8 border-t border-slate-300/70 dark:border-slate-800/50" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-center text-sm text-slate-600 dark:text-slate-400 sm:text-left">
            {`\u00A9 2026 ${personalInfo.name.split(" ")[0]}. Made with `}
            <span className="text-red-500">{`\u2665`}</span>
            {" in Kerala"}
          </p>
          <button
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 rounded-full bg-blue-500 p-3 text-white shadow-lg transition hover:bg-blue-600 hover:shadow-blue-500/50"
            aria-label="Scroll to top"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3-3m0 0l3 3m-3-3v12" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
