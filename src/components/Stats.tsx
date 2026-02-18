'use client';

import { motion } from 'framer-motion';
import AnimatedCounter from './AnimatedCounter';

interface StatsProps {
    stats: {
        totalRepos: number;
        totalStars: number;
        totalCommits: number;
        yearsOnGitHub: number;
        topLanguages: Array<{ name: string; percentage: number }>;
    };
}

export default function Stats({ stats }: StatsProps) {
    const statCards = [
        {
            label: 'Total Repositories',
            value: stats.totalRepos,
            icon: 'folder_open',
            color: 'from-blue-500/20 to-blue-500/0',
            borderColor: 'group-hover:border-blue-500/50',
            iconColor: 'text-blue-400',
            tag: 'Architected'
        },
        {
            label: 'Stars Earned',
            value: stats.totalStars,
            icon: 'star',
            color: 'from-amber-400/20 to-amber-400/0',
            borderColor: 'group-hover:border-amber-400/50',
            iconColor: 'text-amber-400',
            tag: 'Admired'
        },
        {
            label: 'Total Commits',
            value: stats.totalCommits,
            icon: 'analytics',
            color: 'from-primary/20 to-primary/0',
            borderColor: 'group-hover:border-primary/50',
            iconColor: 'text-primary',
            tag: 'Momentum'
        },
        {
            label: 'Years of Loyalty',
            value: stats.yearsOnGitHub,
            icon: 'history_edu',
            color: 'from-neon-cyan/20 to-neon-cyan/0',
            borderColor: 'group-hover:border-neon-cyan/50',
            iconColor: 'text-neon-cyan',
            tag: 'Veteran'
        }
    ];

    return (
        <section className="py-24 px-6 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((card, index) => (
                    <motion.div
                        key={card.label}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className={`glass-card rounded-2xl p-8 flex flex-col justify-between h-[280px] border border-white/5 transition-all group relative overflow-hidden ${card.borderColor}`}
                    >
                        {/* Glow Background */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-8">
                                <div className={`size-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform ${card.iconColor}`}>
                                    <span className="material-symbols-outlined text-3xl">{card.icon}</span>
                                </div>
                                <span className={`text-[9px] font-black uppercase tracking-[0.3em] px-2 py-1 rounded bg-white/5 border border-white/5 ${card.iconColor}`}>
                                    {card.tag}
                                </span>
                            </div>

                            <p className="text-white/30 text-[10px] font-bold tracking-[0.3em] uppercase mb-1">{card.label}</p>
                            <h4 className="text-5xl font-black text-white group-hover:tracking-tight transition-all">
                                <AnimatedCounter value={card.value} />
                            </h4>
                        </div>

                        <div className="relative z-10 mt-auto">
                            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: '100%' }}
                                    transition={{ duration: 1.5, delay: index * 0.1 }}
                                    className={`h-full bg-current ${card.iconColor} opacity-50`}
                                />
                            </div>
                        </div>

                        {/* Decor Lines */}
                        <div className="absolute bottom-0 right-0 w-16 h-16 pointer-events-none opacity-10 group-hover:opacity-20 transition-opacity">
                            <div className="absolute bottom-4 right-4 w-full h-px bg-white" />
                            <div className="absolute bottom-4 right-4 h-full w-px bg-white" />
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

