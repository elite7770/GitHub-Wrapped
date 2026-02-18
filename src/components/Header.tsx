'use client';

import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Header() {
    const { scrollY } = useScroll();
    const backgroundColor = useTransform(
        scrollY,
        [0, 100],
        ['rgba(10, 10, 15, 0)', 'rgba(10, 10, 15, 0.8)']
    );
    const borderOpacity = useTransform(scrollY, [0, 100], [0, 1]);

    return (
        <motion.header
            style={{ backgroundColor }}
            className="fixed top-0 w-full z-50 px-6 md:px-12 py-5 flex items-center justify-between backdrop-blur-sm transition-all"
        >
            <div className="flex items-center gap-4">
                <Link href="/" className="size-11 bg-primary/20 rounded-xl flex items-center justify-center border border-primary/30 group relative overflow-hidden">
                    <div className="absolute inset-0 bg-primary/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    <span className="material-symbols-outlined text-primary group-hover:text-white transition-colors relative z-10 text-2xl">terminal</span>
                </Link>
                <div className="hidden sm:block">
                    <h1 className="text-sm font-bold tracking-[0.2em] uppercase">GITHUB <span className="text-primary tracking-normal font-black italic">WRAPPED</span></h1>
                    <p className="text-[9px] text-white/30 uppercase tracking-[0.3em] font-medium">Lifetime Digital Retrospective</p>
                </div>
            </div>

            <nav className="hidden lg:flex items-center gap-10">
                {['Archetype', 'Stats', 'Pulse', 'Stack', 'Merits'].map((item) => (
                    <a
                        key={item}
                        href={`#${item.toLowerCase()}`}
                        className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 hover:text-primary transition-colors"
                    >
                        {item}
                    </a>
                ))}
            </nav>

            <div className="flex items-center gap-6">
                <Link
                    href="/"
                    className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:border-primary/30 transition-all group"
                >
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/60 group-hover:text-white">Build Yours</span>
                    <span className="material-symbols-outlined text-sm text-primary">add_circle</span>
                </Link>

                <button className="flex items-center justify-center size-10 rounded-xl border border-white/10 hover:bg-white/5 group transition-all">
                    <span className="material-symbols-outlined text-white/40 group-hover:text-white group-hover:scale-110 transition-all text-xl">share</span>
                </button>
            </div>

            {/* Bottom active border */}
            <motion.div
                style={{ opacity: borderOpacity }}
                className="absolute bottom-0 left-0 right-0 h-px bg-white/5"
            />
        </motion.header>
    );
}

