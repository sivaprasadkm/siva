import { contactInfo } from "../models/portfolioData";
import ContactForm from "./ContactForm";

/**
 * Contact section component with info cards and a message form.
 */
export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-6 text-slate-800 shadow-2xl shadow-blue-200/60 dark:border-slate-800/80 dark:bg-none dark:bg-[#040a1d] dark:text-slate-100 dark:shadow-blue-950/60 sm:p-8"
    >
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(71,85,105,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(71,85,105,0.15)_1px,transparent_1px)] [background-size:42px_42px] dark:opacity-30 dark:[background-image:linear-gradient(rgba(71,85,105,0.25)_1px,transparent_1px),linear-gradient(90deg,rgba(71,85,105,0.25)_1px,transparent_1px)]" />
      <div className="pointer-events-none absolute -left-16 top-0 h-48 w-48 rounded-full bg-blue-400/20 blur-3xl dark:bg-blue-500/25" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-56 w-56 rounded-full bg-indigo-400/20 blur-3xl dark:bg-indigo-500/25" />

      <div className="relative">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-emerald-50 px-4 py-1.5 text-sm font-semibold text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
          Available for opportunities
        </div>

        <h2 className="mt-5 text-center text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">Get In Touch</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-slate-600 dark:text-slate-300 sm:text-base">
          Have a project in mind or want to collaborate? Feel free to reach out.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="space-y-6">
            <article className="rounded-2xl border border-slate-200 bg-white/70 p-5 text-left backdrop-blur dark:border-slate-700/80 dark:bg-slate-900/55 sm:p-6">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">Contact Information</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 sm:text-base">Let us connect and discuss your ideas</p>

              <div className="mt-6 space-y-4 text-base text-slate-700 dark:text-slate-100 sm:text-lg">
                <a href={`mailto:${contactInfo.email}`} className="group flex min-w-0 items-center gap-3 transition hover:text-blue-600 dark:hover:text-cyan-300">
                  <div className="shrink-0 rounded-lg bg-blue-100 p-2 transition group-hover:bg-blue-200 dark:bg-cyan-500/15 dark:group-hover:bg-cyan-500/25">
                    <svg className="h-5 w-5 text-blue-600 dark:text-cyan-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="min-w-0 break-all">{contactInfo.email}</span>
                </a>
                <div className="flex items-center gap-3">
                  <div className="shrink-0 rounded-lg bg-emerald-100 p-2 dark:bg-emerald-500/15">
                    <svg className="h-5 w-5 text-emerald-600 dark:text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <span>{contactInfo.location}</span>
                </div>
              </div>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-white/70 p-5 text-left backdrop-blur dark:border-slate-700/80 dark:bg-slate-900/55 sm:p-6">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">Response Time</h3>
              <p className="mt-5 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
                I typically respond within 24-48 hours. Looking forward to hearing from you.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 text-sm font-semibold">
                <a
                  href={contactInfo.github.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-700 transition hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50 dark:border-slate-600 dark:bg-slate-950/70 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:bg-slate-950/90 dark:hover:text-cyan-300"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  GitHub
                </a>
                <a
                  href={contactInfo.Linkedin.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-700 transition hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50 dark:border-slate-600 dark:bg-slate-950/70 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:bg-slate-950/90 dark:hover:text-cyan-300"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.05-8.736 0-9.646h3.554v1.364c.425-.654 1.185-1.586 2.882-1.586 2.105 0 3.684 1.375 3.684 4.331v5.537zM5.337 9.433c-1.144 0-1.915-.759-1.915-1.71 0-.955.77-1.71 1.954-1.71 1.185 0 1.915.755 1.915 1.71 0 .951-.73 1.71-1.954 1.71zm1.575 11.019H3.762V9.806h3.15v10.646zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/>
                  </svg>
                  LinkedIn
                </a>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-700 transition hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50 dark:border-slate-600 dark:bg-slate-950/70 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:bg-slate-950/90 dark:hover:text-cyan-300"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Email
                </a>
              </div>
            </article>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
