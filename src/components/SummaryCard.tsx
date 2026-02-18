'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { AnalysisResult } from '@/lib/analysis';

interface SummaryCardProps {
    data: AnalysisResult;
    username: string;
}

export default function SummaryCard({ data, username }: SummaryCardProps) {
    const [copied, setCopied] = useState(false);

    const handleShare = () => {
        const shareUrl = window.location.href;
        const shareText = `I'm ${data.archetype.name} on GitHub! 🚀\n\n📦 ${data.stats.totalRepos} Repositories\n💻 Top Language: ${data.stats.topLanguages[0]?.name}\n\nCheck out my 2025 GitHub Wrapped! ✨\n\n#GitHubWrapped #DeveloperStory #2025`;

        navigator.clipboard.writeText(`${shareText}\n\n${shareUrl}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section className="py-24 px-6 max-w-5xl mx-auto">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="glass-card rounded-[40px] p-12 md:p-20 relative overflow-hidden text-center border border-white/10"
            >
                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-80 h-80 bg-primary/20 blur-[100px] -z-1" />
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-neon-cyan/10 blur-[100px] -z-1" />

                <div className="relative z-10 flex flex-col items-center">
                    <span className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-[10px] font-black tracking-[0.4em] text-white/40 uppercase mb-8">Final Transmission</span>

                    <h2 className="text-5xl md:text-7xl font-black mb-12 tracking-tighter leading-none">
                        YOU ARE<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-neon-cyan neon-glow">
                            {data.archetype.name.toUpperCase()}
                        </span>
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full mb-16">
                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-1">Impact</span>
                            <span className="text-2xl font-black text-white">{data.stats.totalCommits.toLocaleString()}</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-1">Loyalty</span>
                            <span className="text-2xl font-black text-white">{data.stats.yearsOnGitHub}Y</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-1">Reach</span>
                            <span className="text-2xl font-black text-white">{data.stats.totalStars.toLocaleString()} ⭐</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-1">Focus</span>
                            <span className="text-2xl font-black text-white">{data.stats.topLanguages[0]?.name || 'Code'}</span>
                        </div>
                    </div>

                    <p className="text-white/60 text-lg max-w-xl mx-auto font-light italic leading-relaxed mb-12">
                        "The digital structures you've forged across your journey are the foundation for future innovations. Your legacy as @{username} continues."
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-6">
                        <button
                            onClick={handleShare}
                            className="px-10 py-5 bg-primary text-white font-black rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(127,13,242,0.4)] flex items-center gap-3">
                            <span className="material-symbols-outlined">{copied ? 'check' : 'ios_share'}</span>
                            {copied ? 'COPIED TO CLIPBOARD' : 'SHARE ARCHITECTURE'}
                        </button>
                        <div className="text-[10px] font-bold tracking-[0.3em] text-white/20 uppercase">
                            GITHUB // WRAPPED // 2025
                        </div>
                    </div>
                </div>

                {/* Technical lines decoration */}
                <div className="absolute inset-0 pointer-events-none opacity-20">
                    <div className="absolute top-10 left-10 w-20 h-20 border-t border-l border-white/20" />
                    <div className="absolute top-10 right-10 w-20 h-20 border-t border-r border-white/20" />
                    <div className="absolute bottom-10 left-10 w-20 h-20 border-b border-l border-white/20" />
                    <div className="absolute bottom-10 right-10 w-20 h-20 border-b border-r border-white/20" />
                </div>
            </motion.div>
        </section>
    );
}
