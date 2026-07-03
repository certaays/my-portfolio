const items = [
    {
        icon: '🎹',
        title: 'Piano',
        status: 'Ongoing',
        statusColor: 'text-indigo-400 bg-indigo-400/10',
        description: 'Learning classical and contemporary pieces. The discipline of music directly sharpens how I think about structure and patience in code.',
    },
    {
        icon: '🎸',
        title: 'Guitar',
        status: 'Ongoing',
        statusColor: 'text-amber-400 bg-amber-400/10',
        description: 'Starting with chords, working toward fingerpicking. Another language — just with strings instead of syntax.',
    },
    {
        icon: '🌏',
        title: 'Languages',
        status: 'Ongoing',
        statusColor: 'text-emerald-400 bg-emerald-400/10',
        description: 'Currently focused on Mandarin Chinese. Already speak Indonesian, English, and Korean. Every new language rewires how I see the world.',
    },
];

export default function LearningView() {
    return (
        <div className="space-y-8">
            <div>
                <span className="text-xs uppercase tracking-widest text-indigo-400 font-semibold">Beyond the Screen</span>
                <h2 className="font-serif text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 mt-2 mb-4">
                    Learning
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-400">
                    I believe the best developers are curious about everything — not just code.
                </p>
            </div>

            <div className="flex flex-col gap-5">
                {items.map((item, i) => (
                    <div
                        key={item.title}
                        className="group flex gap-6 p-6 rounded-2xl border border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-sm hover:border-black/20 dark:hover:border-white/15 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/30 hover:-translate-y-0.5 transition-all duration-300"
                        style={{ animationDelay: `${i * 100}ms` }}
                    >
                        <span className="text-5xl shrink-0 leading-none mt-1">{item.icon}</span>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 mb-2">
                                <h3 className="font-bold text-xl text-slate-900 dark:text-white">{item.title}</h3>
                                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${item.statusColor}`}>
                                    {item.status}
                                </span>
                            </div>
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-base">
                                {item.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
