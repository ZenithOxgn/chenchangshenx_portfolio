"use client"
import React, {useState} from "react";
import ProjectCard from "@/app/components/ProjectCard";
import SkillBadge from "@/app/components/SkillBadge";

export default function Home() {
    const name = "Charles";
    const role = "3rd Year Information Technology Student";
    const skills = ["JavaScript", "PHP", "Python","Java"];
    const projects = [
        {
            title: "My Portfolio",
            description: "Personal site built with Next.js and Tailwind.",
            tech: "Next.js",
        },
        {
            title: "Scintillate Band Management System",
            description: "Booking performance and rental management system.",
            tech: "Laravel",
        },
    ];

    const [copied, setCopied] = useState(false);

    return (
        <main className="min-h-screen bg-slate-950 text-slate-100" style={{ fontFamily: "'Georgia', serif" }}>

            {/* Top Nav */}
            <nav className="fixed top-0 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-sm z-10">
                <div className="max-w-4xl mx-auto px-8 py-4 flex justify-between items-center">
                    <span className="text-sm tracking-widest uppercase text-slate-400">Portfolio</span>
                    <div className="flex gap-8 text-sm text-slate-400">
                        <a href="#about" className="hover:text-white transition-colors">About</a>
                        <a href="#skills" className="hover:text-white transition-colors">Skills</a>
                        <a href="#projects" className="hover:text-white transition-colors">Projects</a>
                    </div>
                </div>
            </nav>

            <div className="max-w-4xl mx-auto px-8">

                {/* Hero */}
                <section id="about" className="min-h-screen flex flex-col justify-center border-b border-slate-800">
                    <p className="text-slate-500 text-sm tracking-widest uppercase mb-4">Welcome</p>
                    <h1 className="text-6xl font-bold text-white mb-4 leading-tight">
                        I'm {name}.
                    </h1>
                    <p className="text-slate-400 text-xl mb-6 max-w-xl">{role}, building things for the web.</p>
                    <div className="w-16 h-px bg-slate-600"></div>
                </section>

                {/* Skills */}
                <section id="skills" className="py-24 border-b border-slate-800">
                    <p className="text-slate-500 text-sm tracking-widest uppercase mb-2">What I know</p>
                    <h2 className="text-3xl font-bold mb-10">Skills</h2>
                    <div className="flex gap-3 flex-wrap">
                        {skills.map(skill => (
                            <SkillBadge key={skill}
                                skill={skill}
                            />
                        ))}
                    </div>
                </section>

                {/* Projects */}
                <section id="projects" className="py-24">
                    <p className="text-slate-500 text-sm tracking-widest uppercase mb-2">What I've built</p>
                    <h2 className="text-3xl font-bold mb-10">Projects</h2>
                    <div className="flex flex-col gap-px bg-slate-800">
                        {projects.map((project, index) => (
                            <ProjectCard
                                key={project.title}
                            title={project.title}
                            description={project.description}
                            tech={project.tech}
                            index={index}
                            />
                        ))}
                    </div>
                </section>

                {/* Contact */}
                <section className="py-24 border-t border-slate-800">
                    <p className="text-slate-500 text-sm tracking-widest uppercase mb-2">Get in touch</p>
                    <h2 className="text-3xl font-bold mb-4">Contact</h2>
                    <p className="text-slate-400 mb-8">Open to opportunities and collaborations.</p>
                    <button
                        onClick={async () => {
                            await navigator.clipboard.writeText("your@email.com")
                            setCopied(true)
                            setTimeout(() => setCopied(false), 2000)
                        }}
                        className="border border-slate-700 text-slate-300 px-6 py-3 text-sm tracking-wide hover:border-slate-400 hover:text-white transition-colors"
                    >
                        {copied ? "✓ Copied!" : "Copy Email Address"}
                    </button>
                </section>

            </div>

            {/* Footer */}
            <footer className="border-t border-slate-800 py-8">
                <div className="max-w-4xl mx-auto px-8 flex justify-between text-slate-600 text-sm">
                    <span>{name}</span>
                    <span>Built with Next.js</span>
                </div>
            </footer>

        </main>
    );
}