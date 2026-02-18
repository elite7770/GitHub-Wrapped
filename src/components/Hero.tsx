'use client';

import { motion } from 'framer-motion';

interface HeroProps {
    user: {
        login: string;
        name: string;
        avatarUrl: string;
        createdAt: string;
        bio: string;
    };
}

export default function Hero({ user }: HeroProps) {
    return (
        <section className="min-h-[60vh] flex flex-col items-center justify-center relative px-4 pt-32 pb-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center space-y-8 relative z-10"
            >
                <div className="relative inline-block">
                    <div className="absolute inset-0 bg-primary/30 blur-3xl rounded-full scale-150" />
                    <motion.img
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.2, type: 'spring' }}
                        src={user.avatarUrl}
                        alt={user.login}
                        className="size-24 md:size-32 rounded-3xl border-2 border-white/20 relative z-10 shadow-2xl"
                    />
                    <div className="absolute -bottom-2 -right-2 bg-primary size-8 rounded-xl flex items-center justify-center border-2 border-background-dark z-20">
                        <span className="material-symbols-outlined text-sm">verified</span>
                    </div>
                </div>

                <div className="space-y-4">
                    <p className="uppercase tracking-[0.4em] text-[10px] font-bold text-primary animate-pulse">
                        2025 Digital Retrospective
                    </p>
                    <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-white leading-none uppercase">
                        Decompiling <br />
                        <span className="bg-gradient-to-r from-primary via-purple-400 to-neon-cyan bg-clip-text text-transparent neon-glow">2025</span>
                    </h1>
                    <p className="text-white/50 text-base md:text-xl max-w-lg mx-auto font-light leading-relaxed">
                        Relive the lines, the commits, and the architecture that defined your digital journey, <span className="text-white font-bold tracking-tight">@{user.login}</span>.
                    </p>
                </div>
            </motion.div>
        </section>
    );
}
