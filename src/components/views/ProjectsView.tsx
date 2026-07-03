export default function ProjectsView() {
    return (
        <div className="space-y-8">
            <div>
                <span className="text-xs uppercase tracking-widest text-indigo-400 font-semibold">Work</span>
                <h2 className="font-serif text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 mt-2 mb-4">
                    Projects
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-400">
                    Things I've built. The list is growing.
                </p>
            </div>

            {/* Current Project — This Website */}
            <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-35 transition duration-700" />
                <div className="relative p-6 md:p-8 rounded-2xl border border-indigo-400/20 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/40 dark:to-purple-950/40 backdrop-blur-sm">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-bold uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
                            Current Project
                        </span>
                        <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-400/10 px-3 py-1 rounded-full">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                            </span>
                            Live
                        </span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2">
                        This Portfolio
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                        A dictionary-style developer portfolio — because why make a boring portfolio page when you can make a searchable dictionary? Built with React, TypeScript, and Tailwind CSS.
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {['React', 'TypeScript', 'Tailwind CSS', 'Vite'].map((tag) => (
                            <span key={tag} className="text-xs px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200/50 dark:border-indigo-500/20">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Coming Soon Slots */}
            <div>
                <h3 className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-4">Coming Soon</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[1, 2].map((i) => (
                        <div key={i}
                            className="flex flex-col items-center justify-center gap-2 p-8 rounded-2xl border border-dashed border-black/15 dark:border-white/10 text-slate-400 dark:text-slate-600 min-h-[140px]">
                            <span className="text-3xl">🚧</span>
                            <p className="text-sm font-medium">In progress...</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
