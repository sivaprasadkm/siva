import { skills } from "../models/portfolioData";

const techIcons = [
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg", iconClass: "dark:invert" },
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "Tailwind", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
  { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" }
];

export default function Skills() {
  const scrollItems = [...techIcons, ...techIcons];

  return (
    <section
      id="skills"
      className="px-4 py-14 text-slate-900 dark:text-slate-100 sm:px-8"
    >
      <div className="text-center">
        <h2 className="text-3xl font-black tracking-[0.14em] text-slate-800 dark:text-slate-100 sm:text-5xl">TECHNICAL EXPERTISE</h2>
        <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-indigo-400 to-blue-400" />
      </div>

      <div className="mt-14 overflow-hidden">
        <div className="skill-marquee">
          {scrollItems.map((item, index) => (
            <div
              key={`${item.name}-${index}`}
              className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-slate-300/80 bg-white/80 shadow-lg shadow-slate-900/10 dark:border-slate-700/70 dark:bg-slate-900/65 dark:shadow-black/20"
              title={item.name}
            >
              <img src={item.icon} alt={item.name} className={`h-9 w-9 object-contain ${item.iconClass ?? ""}`} loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-4xl flex-wrap items-center justify-center gap-3">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-md border border-slate-300/80 bg-white/75 px-4 py-1.5 text-sm font-semibold uppercase tracking-wide text-slate-700 dark:border-slate-700/80 dark:bg-slate-900/55 dark:text-slate-300"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
