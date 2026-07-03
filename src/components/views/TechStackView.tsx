const techs = [
    {
        name: 'React', category: 'Library',
        color: 'text-cyan-400', bg: 'from-cyan-400/10 to-cyan-500/5',
        border: 'border-cyan-400/20 hover:border-cyan-400/50',
        icon: '⚛', note: 'My primary tool for building interactive UIs.',
    },
    {
        name: 'TypeScript', category: 'Language',
        color: 'text-blue-400', bg: 'from-blue-500/10 to-blue-600/5',
        border: 'border-blue-500/20 hover:border-blue-400/50',
        icon: 'TS', note: 'Bugs caught at compile time never reach users.',
    },
    {
        name: 'Next.js', category: 'Framework',
        color: 'text-slate-300', bg: 'from-slate-400/10 to-slate-500/5',
        border: 'border-slate-400/20 hover:border-slate-300/50',
        icon: 'N→', note: 'React, but with superpowers for routing and SSR.',
    },
    {
        name: 'Vue.js', category: 'Framework',
        color: 'text-emerald-400', bg: 'from-emerald-400/10 to-emerald-500/5',
        border: 'border-emerald-400/20 hover:border-emerald-400/50',
        icon: 'V', note: 'My first love in component-based development.',
    },
    {
        name: 'Tailwind CSS', category: 'Styling',
        color: 'text-teal-400', bg: 'from-teal-400/10 to-teal-500/5',
        border: 'border-teal-400/20 hover:border-teal-400/50',
        icon: '~', note: 'Utility-first CSS that makes design fast.',
    },
    {
        name: 'Bootstrap', category: 'Styling',
        color: 'text-purple-400', bg: 'from-purple-500/10 to-purple-600/5',
        border: 'border-purple-500/20 hover:border-purple-400/50',
        icon: 'B', note: 'Where it all began. The grid system I learned first.',
    },
];

export default function TechStackView() {
    return (
        <div className="space-y-8">
            <div>
                <span className="text-xs uppercase tracking-widest text-indigo-400 font-semibold">Skills</span>
                <h2 className="font-serif text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 mt-2 mb-4">
                    Tech Stack
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-400">
                    Frontend-focused, always learning. These are the tools I actually use to build things.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {techs.map((tech, i) => (
                    <div
                        key={tech.name}
                        className={`group rounded-2xl border bg-gradient-to-br ${tech.bg} ${tech.border} p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/10 dark:hover:shadow-black/40`}
                        style={{ animationDelay: `${i * 80}ms` }}
                    >
                        <div className="flex items-start justify-between mb-4">
                            <span className={`text-2xl font-black font-mono ${tech.color}`}>{tech.icon}</span>
                            <span className="text-xs font-semibold tracking-widest uppercase text-slate-400 dark:text-slate-600">
                                {tech.category}
                            </span>
                        </div>
                        <h3 className={`text-xl font-bold mb-2 ${tech.color}`}>{tech.name}</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{tech.note}</p>
                    </div>
                ))}
            </div>

            <p className="text-center text-sm text-slate-400 dark:text-slate-600 pt-4">
                This list keeps growing. 📈
            </p>
        </div>
    );
}
