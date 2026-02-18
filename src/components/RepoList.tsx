'use client';

import { motion } from 'framer-motion';
import { Repository } from '@/lib/github';

interface RepoListProps {
    repos: Repository[];
}

export default function RepoList({ repos }: RepoListProps) {
    if (!repos || repos.length === 0) return null;

    return (
        <section className="py-24 px-6 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
            >
                <p className="uppercase tracking-[0.4em] text-[10px] font-bold text-primary mb-2">Featured Work</p>
                <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter">
                    Top <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">Creations</span>
                </h2>
                <p className="text-white/50 max-w-2xl mx-auto font-light leading-relaxed">
                    The repositories where your most impactful contributions took shape this year.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {repos.map((repo, index) => (
                    <motion.a
                        key={repo.name}
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className="group glass-card p-10 rounded-2xl border border-white/5 hover:border-primary/40 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden"
                    >
                        {/* Subtle Glow */}
                        <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/5 rounded-full blur-[60px] group-hover:bg-primary/10 transition-colors" />

                        <div className="relative z-10 flex flex-col h-full">
                            <div className="flex items-center justify-between mb-8">
                                <div className="size-14 bg-primary/20 rounded-xl flex items-center justify-center border border-primary/30 group-hover:bg-primary/30 transition-colors duration-300">
                                    <span className="material-symbols-outlined text-primary text-3xl">folder_zip</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-white/60">
                                        <span className="material-symbols-outlined text-[14px]">star</span>
                                        {repo.stargazerCount}
                                    </span>
                                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-white/60">
                                        <span className="material-symbols-outlined text-[14px]">fork_right</span>
                                        {repo.forkCount}
                                    </span>
                                </div>
                            </div>

                            <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors tracking-tight">
                                {repo.name}
                            </h3>

                            <p className="text-white/40 text-sm mb-8 line-clamp-2 leading-relaxed h-[40px] font-light italic">
                                "{repo.description || "Building future structures through code."}"
                            </p>

                            <div className="mt-auto flex items-center gap-3">
                                {repo.primaryLanguage && (
                                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                                        <div
                                            className="size-2 rounded-full shadow-[0_0_8px_currentColor]"
                                            style={{ backgroundColor: getLangColor(repo.primaryLanguage.name) }}
                                        />
                                        <span className="text-[10px] uppercase font-bold tracking-widest text-primary/80">
                                            {repo.primaryLanguage.name}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.a>
                ))}
            </div>
        </section>
    );
}

function getLangColor(name: string): string {
    const colors: Record<string, string> = {
        'TypeScript': '#3178c6',
        'JavaScript': '#f1e05a',
        'Python': '#3572A5',
        'Rust': '#dea584',
        'React': '#61dafb',
        'Vue': '#41b883',
        'Next.js': '#fff',
    };
    return colors[name] || '#7f0df2';
}

