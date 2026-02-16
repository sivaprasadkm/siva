import { personalInfo } from "../models/portfolioData";

export default function About() {
  return (
    <section id="about" className="glass-card">
      <div className="section-subtitle">About</div>
      <h2 className="section-title">Engineering With Product Mindset</h2>
      <p className="max-w-4xl leading-relaxed text-slate-600 dark:text-slate-300">{personalInfo.intro}</p>
    </section>
  );
}
