type SkillBadgeProps = {
    skill: string,
}

export default function SkillBadge({skill}: SkillBadgeProps ) {
    return (
        <span key={skill}
              className="border border-slate-700 text-slate-300 px-5 py-2 text-sm tracking-wide hover:border-slate-400 hover:text-white transition-colors">
                    {skill}
        </span>
    );
}