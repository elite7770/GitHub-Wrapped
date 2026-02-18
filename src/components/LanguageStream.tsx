'use client';

import { ResponsiveStream } from '@nivo/stream';
import { motion } from 'framer-motion';
import { LanguageDNA } from '@/lib/analysis';

interface LanguageStreamProps {
    data: LanguageDNA[];
}

export default function LanguageStream({ data }: LanguageStreamProps) {
    if (!data || data.length === 0) return null;

    // Extract all unique languages and limit for clarity
    const languages = Array.from(
        new Set(
            data.flatMap(yearData =>
                Object.keys(yearData).filter(key => key !== 'year')
            )
        )
    ).slice(0, 8);

    // Transform data for Nivo
    const transformedData = data.map(yearData => {
        const entry: any = { year: yearData.year };
        languages.forEach(lang => {
            entry[lang] = yearData[lang] || 0;
        });
        return entry;
    });

    const colors = [
        '#7f0df2', // Primary Purple
        '#00f5ff', // Neon Cyan
        '#ff00e5', // Neon Magenta
        '#facc15', // Amber
        '#22c55e', // Green
        '#3b82f6', // Blue
        '#ef4444', // Red
        '#f97316', // Orange
    ];

    // Calculate language totals for the legend and finding the dominant one
    const languageTotals = languages.map(lang => ({
        name: lang,
        total: data.reduce((sum, d) => sum + (Number(d[lang]) || 0), 0)
    })).sort((a, b) => b.total - a.total);

    const dominant = languageTotals[0];
    const grandTotal = languageTotals.reduce((a, b) => a + b.total, 0);

    return (
        <section className="py-32 px-6 max-w-7xl mx-auto relative" id="stack">
            {/* Sector ID Header */}
            <div className="absolute top-0 left-12 h-24 w-px bg-gradient-to-b from-primary/50 to-transparent" />

            <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-100px' }}
                className="glass-card rounded-[48px] border border-white/5 relative overflow-hidden"
            >
                {/* Scanline Animation */}
                <div className="absolute inset-0 pointer-events-none z-20">
                    <motion.div
                        animate={{ top: ['-10%', '110%'] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        className="absolute left-0 w-full h-[20%] bg-gradient-to-b from-transparent via-primary/5 to-transparent opacity-30"
                    />
                </div>

                {/* Technical Grid Background */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
                    backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                }} />

                <div className="relative z-10 p-10 md:p-20 flex flex-col lg:flex-row gap-16">
                    {/* Visualizer Wing */}
                    <div className="flex-[1.5] relative">
                        <header className="mb-12 flex items-start justify-between">
                            <div>
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="w-10 h-px bg-primary" />
                                    <span className="text-[10px] font-black tracking-[0.4em] text-primary uppercase">Stack Archeology</span>
                                </div>
                                <h2 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter leading-none">
                                    Stack <span className="bg-clip-text text-transparent bg-gradient-to-r from-neon-cyan via-primary to-neon-magenta neon-glow">DNA</span>
                                </h2>
                                <p className="text-white/40 text-lg max-w-md font-light">
                                    Visualizing the organic growth and shifting dominance of your technical ecosystem.
                                </p>
                            </div>

                            <div className="hidden md:flex flex-col items-end">
                                <div className="px-5 py-3 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-4">
                                    <div className="flex flex-col items-end">
                                        <span className="text-[8px] font-black text-white/30 uppercase tracking-[0.2em]">Primary Sequence</span>
                                        <span className="text-sm font-black text-white capitalize">{dominant.name}</span>
                                    </div>
                                    <div className="size-11 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/30 shadow-[0_0_15px_rgba(127,13,242,0.3)]">
                                        <span className="material-symbols-outlined text-primary">biotech</span>
                                    </div>
                                </div>
                            </div>
                        </header>

                        <div className="h-[400px] w-full relative group">
                            <ResponsiveStream
                                data={transformedData}
                                keys={languages}
                                margin={{ top: 20, right: 10, bottom: 40, left: 10 }}
                                axisTop={null}
                                axisRight={null}
                                axisBottom={{
                                    tickSize: 0,
                                    tickPadding: 20,
                                    tickRotation: 0,
                                    format: (v) => v,
                                }}
                                axisLeft={null}
                                offsetType="silhouette"
                                colors={colors}
                                fillOpacity={0.8}
                                borderColor={{ from: 'color', modifiers: [['darker', 0.5]] }}
                                enableGridX={false}
                                enableGridY={false}
                                curve="basis"
                                theme={{
                                    axis: {
                                        ticks: {
                                            text: {
                                                fill: '#ffffff20',
                                                fontSize: 10,
                                                fontWeight: 800,
                                                fontFamily: 'Space Grotesk',
                                            },
                                        },
                                    },
                                    tooltip: {
                                        container: {
                                            background: '#0a0a0f',
                                            color: '#fff',
                                            fontSize: '12px',
                                            borderRadius: '16px',
                                            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8)',
                                            border: '1px solid rgba(127, 13, 242, 0.3)',
                                            padding: '16px',
                                            backdropFilter: 'blur(20px)',
                                        },
                                    },
                                }}
                            />
                        </div>
                    </div>

                    {/* Data / Insight Wing */}
                    <div className="lg:w-96 flex flex-col">
                        <div className="glass-panel rounded-3xl p-8 border border-white/5 relative h-full flex flex-col bg-white/5">
                            <h3 className="text-[10px] font-black text-white/30 uppercase tracking-[0.5em] mb-10 flex items-center gap-3">
                                <span className="material-symbols-outlined text-sm">dna</span>
                                Ecosystem Breakdown
                            </h3>

                            <div className="space-y-6 flex-1">
                                {languageTotals.map((lang, i) => (
                                    <div key={lang.name} className="group cursor-default">
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className="size-3 rounded-full group-hover:scale-150 transition-transform shadow-[0_0_12px_currentColor]"
                                                    style={{ color: colors[i % colors.length], backgroundColor: 'currentColor' }}
                                                />
                                                <span className="text-sm font-bold text-white/70 group-hover:text-white transition-colors capitalize">{lang.name}</span>
                                            </div>
                                            <span className="text-[10px] font-black text-white/40 tabular-nums">
                                                {((lang.total / grandTotal) * 100).toFixed(1)}%
                                            </span>
                                        </div>
                                        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${(lang.total / grandTotal) * 100}%` }}
                                                className="h-full opacity-40 group-hover:opacity-100 transition-opacity"
                                                style={{ backgroundColor: colors[i % colors.length] }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-12 space-y-4">
                                <div className="p-5 rounded-2xl bg-white/5 border border-white/10 flex gap-4 items-center">
                                    <div className="size-10 rounded-xl bg-neon-cyan/10 flex items-center justify-center border border-neon-cyan/20">
                                        <span className="material-symbols-outlined text-neon-cyan text-xl">insights</span>
                                    </div>
                                    <div>
                                        <h4 className="text-[9px] font-black text-neon-cyan uppercase tracking-widest">Stack Stability</h4>
                                        <p className="text-xs text-white/50 mt-1">High retention in primary layers. Solid architectural foundation.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Background Decor */}
                <div className="absolute -bottom-10 -right-10 w-96 h-96 bg-primary/20 blur-[150px] pointer-events-none" />
                <div className="absolute -top-10 -left-10 w-96 h-96 bg-neon-cyan/10 blur-[150px] pointer-events-none" />
            </motion.div>
        </section>
    );
}
