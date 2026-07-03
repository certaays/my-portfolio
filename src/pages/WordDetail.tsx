import dictionary from '../data/dictionary.json';
import { DictionaryWord } from '../type';
import TechStackView from '../components/views/TechStackView';
import LanguageView from '../components/views/LanguageView';
import LearningView from '../components/views/LearningView';
import ProjectsView from '../components/views/ProjectsView';

type WordDetailProps = {
    wordId: string;
    onBack: () => void;
};

// Map special IDs to custom view components
const CUSTOM_VIEWS: Record<string, React.FC> = {
    tech_stack: TechStackView,
    language: LanguageView,
    learning: LearningView,
    projects: ProjectsView,
};

export default function WordDetail({ wordId, onBack }: WordDetailProps) {
    const words = dictionary as DictionaryWord[];
    const currentWord = words.find((item) => item.id === wordId);
    const CustomView = CUSTOM_VIEWS[wordId];

    // Neither a custom page nor a dictionary word
    if (!currentWord && !CustomView) {
        return (
            <div className="flex flex-col items-center justify-center text-center py-20">
                <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-4">Word not found!</h2>
                <button onClick={onBack} className="text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 transition-colors">
                    ← Back to Dictionary
                </button>
            </div>
        );
    }

    return (
        <div className="w-full max-w-3xl mx-auto pt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Back button — always visible */}
            <button
                onClick={onBack}
                className="inline-flex items-center text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 mb-8 transition-all group font-medium"
            >
                <span className="bg-slate-100 dark:bg-slate-800 p-2 rounded-full mr-3 group-hover:-translate-x-1 transition-transform border border-slate-200 dark:border-slate-700 group-hover:border-indigo-300 dark:group-hover:border-indigo-500/50">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                </span>
                Back to Dictionary
            </button>

            {/* Custom showcase page */}
            {CustomView ? (
                <CustomView />
            ) : (
                /* Standard dictionary word card */
                <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
                    <article className="relative bg-white/80 dark:bg-slate-900/80 border border-slate-200/50 dark:border-white/10 rounded-2xl p-8 md:p-12 backdrop-blur-xl shadow-xl transition-colors">
                        <div className="flex items-center justify-between mb-8">
                            <span className="px-3 py-1 text-xs font-semibold tracking-wider text-indigo-600 bg-indigo-100 dark:text-indigo-300 dark:bg-indigo-900/30 rounded-full uppercase">
                                Term
                            </span>
                            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-700 to-transparent ml-6" />
                        </div>

                        <h2 className="font-serif text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 mb-8 pb-2">
                            {currentWord!.word}
                        </h2>

                        <div className="relative">
                            <span className="absolute -top-6 -left-4 text-6xl text-indigo-500/10 dark:text-indigo-400/10 font-serif leading-none">"</span>
                            <p className="text-xl md:text-2xl text-slate-700 dark:text-slate-300 leading-relaxed font-light relative z-10">
                                {currentWord!.definition}
                            </p>
                        </div>

                        {currentWord!.project && (
                            <div className="mt-12 pt-8 border-t border-slate-200/50 dark:border-slate-700/50">
                                <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 border border-indigo-100/50 dark:border-indigo-500/20 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:shadow-lg transition-all">
                                    <div>
                                        <h3 className="flex items-center text-sm uppercase tracking-widest text-indigo-600 dark:text-indigo-400 font-bold mb-2">
                                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                            </svg>
                                            Related Project
                                        </h3>
                                        <p className="text-2xl font-semibold text-slate-900 dark:text-white">
                                            {currentWord!.project.name}
                                        </p>
                                    </div>
                                    <a
                                        href={currentWord!.project.url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center justify-center px-8 py-3 font-semibold text-white bg-indigo-600 border border-transparent rounded-xl hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all shrink-0 group/btn"
                                    >
                                        <span className="flex items-center">
                                            View Project
                                            <svg className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                            </svg>
                                        </span>
                                    </a>
                                </div>
                            </div>
                        )}
                    </article>
                </div>
            )}
        </div>
    );
}
