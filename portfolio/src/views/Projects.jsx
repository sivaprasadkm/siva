import { projects } from "../models/portfolioData";

export default function Projects() {
  return (
    <section id="projects" className="glass-card">
      <div className="section-subtitle">Selected Work</div>
      <h2 className="section-title">Projects</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <article key={project.title} className="project-card">
            <img className="h-44 w-full rounded-xl border border-slate-200/80 object-cover dark:border-slate-700/70" src={project.image} alt={project.title} loading="lazy" />
            <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-slate-100">{project.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{project.description}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.stack.map((item) => (
                <span key={`${project.title}-${item}`} className="project-tag">
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <a className="primary-btn" href={project.liveUrl} target="_blank" rel="noreferrer">
                Live Demo
              </a>
              <a className="ghost-btn" href={project.repoUrl} target="_blank" rel="noreferrer">
                Source Code
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
