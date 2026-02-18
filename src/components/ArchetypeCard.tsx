'use client';

import { motion } from 'framer-motion';
import { Archetype } from '@/lib/analysis';

interface ArchetypeCardProps {
    archetype: Archetype;
}

export default function ArchetypeCard({ archetype }: ArchetypeCardProps) {
    return (
        <section className="flex justify-center pb-20 px-6">
            <div className="perspective-1000 w-full flex justify-center">
                <motion.div
                    initial={{ rotateX: 5, rotateY: -5 }}
                    animate={{ rotateX: [5, 10, 5], rotateY: [-5, 5, -5] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="w-80 md:w-96 h-[500px] glass-card rounded-2xl relative p-1 flex flex-col items-center group cursor-default shadow-2xl"
                >
                    {/* Subtle inner gradient border */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-primary/40 to-transparent opacity-50 pointer-events-none"></div>

                    {/* Card Content */}
                    <div className="relative w-full h-full flex flex-col items-center justify-between py-12 px-8 rounded-2xl overflow-hidden">

                        {/* Top Label */}
                        <div className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary/80">Persona Type</div>

                        {/* Icon Container */}
                        <div className="relative w-40 h-40 flex items-center justify-center">
                            {/* Glowing ring background */}
                            <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/40 transition-all duration-700"></div>

                            {/* Emoji as Icon */}
                            <div className="relative z-10 text-8xl drop-shadow-[0_0_15px_rgba(127,13,242,0.6)]">
                                {archetype.emoji}
                            </div>
                        </div>

                        {/* Card Title */}
                        <div className="text-center space-y-2 relative z-10">
                            <h2 className="text-3xl font-bold tracking-wider text-white neon-glow uppercase">{archetype.name}</h2>
                            <div className="h-0.5 w-12 bg-primary mx-auto rounded-full"></div>
                        </div>

                        {/* Description */}
                        <div className="text-center">
                            <p className="text-[10px] text-white/60 uppercase tracking-widest leading-relaxed">
                                {archetype.description}
                            </p>
                        </div>
                    </div>

                    {/* Holographic Scanline Effect */}
                    <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-primary/5 to-transparent h-20 w-full animate-[scan_4s_linear_infinite] bg-[length:100%_2px] bg-no-repeat"></div>
                </motion.div>
            </div>
        </section>
    );
}
