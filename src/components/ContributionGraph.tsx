'use client';

import { motion } from 'framer-motion';

interface ContributionDay {
    contributionCount: number;
    date: string;
    color: string;
}

interface ContributionWeek {
    contributionDays: ContributionDay[];
}

interface ContributionGraphProps {
    data: {
        totalContributions: number;
        weeks: ContributionWeek[];
    };
}

export default function ContributionGraph({ data }: ContributionGraphProps) {
    const weeks = data.weeks;

    return (
        <section className="py-24 px-6 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8 }}
                className="glass-card rounded-3xl p-10 md:p-14 relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 p-8">
                    <span className="material-symbols-outlined text-primary/20 text-6xl">grid_view</span>
                </div>

                <div className="mb-12 relative z-10">
                    <span className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-[10px] font-bold tracking-[0.3em] text-primary uppercase mb-4 inline-block">Temporal Activity</span>
                    <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter">
                        The <span className="neon-glow text-primary">Grind</span>
                    </h2>
                    <p className="text-white/50 font-light text-lg">
                        <span className="text-white font-bold">{data.totalContributions.toLocaleString()}</span> contributions across the architectural span of the year.
                    </p>
                </div>

                <div className="overflow-x-auto pb-6 custom-scrollbar relative z-10">
                    <div className="flex gap-1.5 justify-start min-w-max">
                        {weeks.map((week, wIndex) => (
                            <div key={wIndex} className="flex flex-col gap-1.5">
                                {week.contributionDays.map((day, dIndex) => (
                                    <motion.div
                                        key={day.date}
                                        initial={{ opacity: 0, scale: 0.5 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: wIndex * 0.005 + dIndex * 0.01 }}
                                        className="w-3 h-3 md:w-3.5 md:h-3.5 rounded-[2px] transition-all duration-300 hover:scale-150 hover:z-20 cursor-crosshair group relative"
                                        style={{
                                            backgroundColor: day.contributionCount > 0 ? getContributionColor(day.contributionCount) : 'rgba(255,255,255,0.03)',
                                            boxShadow: day.contributionCount > 5 ? `0 0 10px ${getContributionColor(day.contributionCount)}40` : 'none',
                                        }}
                                    >
                                        {/* Tooltip on hover */}
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black text-white text-[10px] rounded opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none transition-opacity font-bold z-30">
                                            {day.contributionCount} commits • {new Date(day.date).toLocaleDateString()}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex items-center justify-between mt-8 pt-8 border-t border-white/5 relative z-10">
                    <div className="flex items-center gap-6">
                        <div className="flex flex-col">
                            <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold mb-1">Consistency</span>
                            <span className="text-xl font-bold text-white">{(data.totalContributions / 365).toFixed(1)} <span className="text-xs text-white/40">Daily Avg</span></span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 text-[10px] font-bold tracking-widest text-white/30 uppercase">
                        <span>Lull</span>
                        <div className="flex gap-1">
                            <div className="w-3 h-3 rounded-[1px] bg-white/5" />
                            <div className="w-3 h-3 rounded-[1px]" style={{ background: '#7f0df240' }} />
                            <div className="w-3 h-3 rounded-[1px]" style={{ background: '#7f0df280' }} />
                            <div className="w-3 h-3 rounded-[1px]" style={{ background: '#7f0df2' }} />
                            <div className="w-3 h-3 rounded-[1px] shadow-[0_0_10px_#00f5ff] bg-neon-cyan" />
                        </div>
                        <span>Peak</span>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}

function getContributionColor(count: number): string {
    if (count === 0) return 'rgba(255,255,255,0.05)';
    if (count <= 2) return '#7f0df240';
    if (count <= 5) return '#7f0df280';
    if (count <= 10) return '#7f0df2';
    return '#00f5ff'; // Neon Cyan for peaks
}

