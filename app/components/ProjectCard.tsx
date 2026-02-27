type ProjectCardProps = {
    title: string,
    description: string,
    tech: string,
    index: number
}

export default function ProjectCard ({title, description, tech, index}: ProjectCardProps) {
    return (
        <div className="bg-slate-950 p-8 flex justify-between items-start hover:bg-slate-900 transition-colors group">
            <div>
                <p className="text-slate-500 text-xs tracking-widest uppercase mb-2">0{index + 1}</p>
                <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
                <p className="text-slate-400 text-sm max-w-md">{description}</p>
            </div>
            <span className="text-xs border border-slate-700 text-slate-400 px-3 py-1 shrink-0 ml-8">
        {tech}
      </span>
        </div>
    );
}