type Project = {
  name: string;
  tag: string;
  desc: string;
  stack: string[];
  href: string;
};

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.href}
      className="group block border border-blue-900/60 bg-panel-raised/40 rounded-md p-5 transition-all hover:border-amber-400/40 hover:shadow-glow-sm"
    >
      <div className="flex items-baseline gap-3 mb-2">
        <h2 className="text-blue-100 group-hover:text-amber-400 transition-colors">
          {project.name}
        </h2>
        <span className="text-xs text-blue-600 border border-blue-800 rounded px-1.5 py-0.5">
          {project.tag}
        </span>
      </div>
      <p className="text-sm text-blue-300 leading-relaxed mb-4">
        {project.desc}
      </p>
      <div className="flex flex-wrap gap-2 mb-4">
        {project.stack.map((s) => (
          <span
            key={s}
            className="text-xs text-blue-500 border border-blue-800 px-2 py-0.5 rounded"
          >
            {s}
          </span>
        ))}
      </div>
      <span className="text-xs text-blue-500 group-hover:text-amber-400 transition-colors">
        → repo
      </span>
    </a>
  );
}
