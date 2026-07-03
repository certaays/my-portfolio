const humanLangs = [
    { name: 'Indonesian', flag: '🇮🇩', level: 'Native', dots: 5, color: 'text-emerald-500', bgDot: 'bg-emerald-500' },
    { name: 'English', flag: '🇬🇧', level: 'Fluent', dots: 4, color: 'text-blue-500', bgDot: 'bg-blue-500' },
    { name: 'Korean', flag: '🇰🇷', level: 'Conversational', dots: 3, color: 'text-purple-500', bgDot: 'bg-purple-500' },
    { name: 'Chinese', flag: '🇨🇳', level: 'Learning', dots: 1, color: 'text-amber-500', bgDot: 'bg-amber-500' },
];

const codeLangs = [
    { name: 'TypeScript', note: 'My primary language — types make me sleep better.' },
    { name: 'JavaScript', note: 'The foundation everything web runs on.' },
    { name: 'HTML / CSS', note: 'The bones and skin of every website.' },
];

function Dots({ filled, bgDot }: { filled: number; bgDot: string }) {
    return (
        <div className="flex gap-1.5 mt-1">
            {Array.from({ length: 5 }).map((_, i) => (
                <span
                    key={i}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${i < filled ? bgDot : 'bg-slate-200 dark:bg-slate-700'}`}
                />
            ))}
        </div>
    );
}

export default function LanguageView() {
    return (
        <div className="space-y-10">
            <div>
                <span className="text-xs uppercase tracking-widest text-indigo-400 font-semibold">Multilingual</span>
                <h2 className="font-serif text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 mt-2 mb-4">
                    Language
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-400">
                    I speak four human languages and write in three programming ones.
                </p>
            </div>

            {/* Human Languages */}
            <div>
                <h3 className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-4">Human</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {humanLangs.map((lang) => (
                        <div key={lang.name}
                            className="flex items-center gap-5 p-5 rounded-2xl border border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-sm hover:border-black/20 dark:hover:border-white/20 transition-all">
                            <span className="text-4xl">{lang.flag}</span>
                            <div>
                                <p className="font-bold text-slate-900 dark:text-white">{lang.name}</p>
                                <p className={`text-xs font-semibold mb-1.5 ${lang.color}`}>{lang.level}</p>
                                <Dots filled={lang.dots} bgDot={lang.bgDot} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Code Languages */}
            <div>
                <h3 className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-4">Code</h3>
                <div className="flex flex-col gap-3">
                    {codeLangs.map((lang) => (
                        <div key={lang.name}
                            className="flex items-center justify-between p-5 rounded-2xl border border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 hover:border-black/20 dark:hover:border-white/20 transition-all">
                            <span className="font-bold font-mono text-slate-900 dark:text-white">{lang.name}</span>
                            <span className="text-sm text-slate-500 dark:text-slate-400 text-right max-w-xs hidden sm:block">{lang.note}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
