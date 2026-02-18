'use client';

import { motion } from 'framer-motion';
import { Achievement } from '@/lib/analysis';

interface AchievementsProps {
    achievements: Achievement[];
}

export default function Achievements({ achievements }: AchievementsProps) {
    if (!achievements || achievements.length === 0) return null;

    return (
        <section className="py-24 px-6 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="text-center mb-16"
            >
                <span className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-[10px] font-bold tracking-[0.3em] text-primary uppercase mb-4 inline-block">Milestones</span>
                <h2 className="text-4xl md:text-6xl font-black mb-4">Architectural <span className="text-primary">Merits</span></h2>
                <p className="text-white/50 max-w-2xl mx-auto font-light">Rare recognitions earned through consistent contribution and technical excellence.</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {achievements.map((achievement, index) => (
                    <motion.div
                        key={achievement.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="glass-card p-8 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-primary/30 transition-all"
                    >
                        <div className={`absolute top-0 right-0 px-3 py-1 text-[8px] font-black uppercase tracking-widest rounded-bl-lg ${achievement.rarity === 'Legendary' ? 'bg-amber-400 text-black shadow-[0_0_15px_rgba(251,191,36,0.5)]' :
                                achievement.rarity === 'Epic' ? 'bg-purple-500 text-white' :
                                    achievement.rarity === 'Rare' ? 'bg-cyan-400 text-black' :
                                        'bg-white/10 text-white/60'
                            }`}>
                            {achievement.rarity}
                        </div>

                        <div className="flex items-start gap-6">
                            <div className={`size-16 rounded-xl flex items-center justify-center border transition-all duration-500 ${achievement.rarity === 'Legendary' ? 'bg-amber-400/10 border-amber-400/30 text-amber-400' :
                                    achievement.rarity === 'Epic' ? 'bg-purple-500/10 border-purple-500/30 text-purple-500' :
                                        achievement.rarity === 'Rare' ? 'bg-cyan-400/10 border-cyan-400/30 text-cyan-400' :
                                            'bg-white/5 border-white/10 text-white/40'
                                } group-hover:scale-110 group-hover:rotate-3`}>
                                <span className="material-symbols-outlined text-4xl">{achievement.icon}</span>
                            </div>

                            <div className="flex-1">
                                <h3 className="text-xl font-bold mb-2 group-hover:text-white transition-colors">{achievement.title}</h3>
                                <p className="text-sm text-white/40 font-light leading-relaxed">{achievement.description}</p>
                            </div>
                        </div>

                        {/* Particle effect for Legendary */}
                        {achievement.rarity === 'Legendary' && (
                            <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent animate-pulse" />
                        )}
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
