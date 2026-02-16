import { useContactForm } from "../controllers/useContactForm";

const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "";

/**
 * ContactForm component for collecting user messages.
 */
export default function ContactForm() {
  const { handleSubmit, status } = useContactForm();
  const isConfigured = Boolean(accessKey);

  return (
    <form
      className="rounded-2xl border border-slate-200 bg-white/70 p-6 text-left backdrop-blur dark:border-slate-700/80 dark:bg-slate-900/55"
      onSubmit={handleSubmit}
    >
      <input type="hidden" name="access_key" value={accessKey} />
      <input type="hidden" name="from_name" value="Portfolio Contact Form" />
      <input type="checkbox" name="botcheck" className="hidden" tabIndex="-1" autoComplete="off" />

      <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">Send a Message</h3>
      <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
        Fill out the form below and I&apos;ll get back to you soon
      </p>

      <div className="mt-6 grid gap-4">
        <label className="grid gap-2">
          <span className="text-base font-semibold text-slate-800 dark:text-slate-100">Name</span>
          <input
            type="text"
            name="name"
            placeholder="Your name"
            required
            className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950/75 dark:text-slate-100 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/25"
          />
        </label>

        <label className="grid gap-2">
          <span className="text-base font-semibold text-slate-800 dark:text-slate-100">Email</span>
          <input
            type="email"
            name="email"
            placeholder="your.email@example.com"
            required
            className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950/75 dark:text-slate-100 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/25"
          />
        </label>

        <label className="grid gap-2">
          <span className="text-base font-semibold text-slate-800 dark:text-slate-100">Subject</span>
          <input
            type="text"
            name="subject"
            placeholder="What&apos;s this about?"
            required
            className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950/75 dark:text-slate-100 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/25"
          />
        </label>

        <label className="grid gap-2">
          <span className="text-base font-semibold text-slate-800 dark:text-slate-100">Message</span>
          <textarea
            name="message"
            placeholder="Your message..."
            rows="4"
            required
            className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950/75 dark:text-slate-100 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/25"
          />
        </label>
      </div>

      <button
        type="submit"
        className="mt-5 inline-flex w-full items-center justify-center rounded-xl border border-blue-500/60 bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-base font-semibold text-white shadow-lg shadow-blue-900/30 transition hover:from-blue-500 hover:to-indigo-500 dark:border-cyan-400/60 dark:shadow-blue-900/40 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={!isConfigured}
      >
        Send Message
      </button>

      {!isConfigured ? (
        <p className="mt-3 text-sm font-semibold text-amber-700 dark:text-amber-300">
          Add VITE_WEB3FORMS_ACCESS_KEY in .env to enable submissions.
        </p>
      ) : null}
      {status ? <p className="mt-3 text-sm font-semibold text-blue-700 dark:text-cyan-200">{status}</p> : null}
    </form>
  );
}
