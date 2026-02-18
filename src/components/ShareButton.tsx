'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ShareButtonProps {
    username: string;
    archetype: string;
    stats: {
        totalRepos: number;
        topLanguage: string;
    };
}

export default function ShareButton({ username, archetype, stats }: ShareButtonProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [copied, setCopied] = useState(false);

    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
    const shareText = `I'm ${archetype} on GitHub! 🚀\n\n📦 ${stats.totalRepos} Repositories\n💻 Top Language: ${stats.topLanguage}\n\nCheck out my 2025 GitHub Wrapped! ✨\n\n#GitHubWrapped #DeveloperStory #2025`;

    const handleCopy = () => {
        navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const shareToTwitter = () => {
        window.open(
            `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
            '_blank'
        );
    };

    return (
        <div className="fixed bottom-10 right-10 z-[60]">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.8, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: 20, scale: 0.8, filter: 'blur(10px)' }}
                        className="absolute bottom-20 right-0 glass-card p-3 rounded-2xl flex flex-col gap-2 min-w-[200px] border border-white/10 shadow-2xl"
                    >
                        <div className="px-4 py-2 border-b border-white/5 mb-1">
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">Select Channel</span>
                        </div>
                        <button
                            onClick={shareToTwitter}
                            className="flex items-center gap-4 px-4 py-3 hover:bg-primary/20 rounded-xl transition-all group"
                        >
                            <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">share</span>
                            <span className="font-bold text-sm">Post to X</span>
                        </button>
                        <button
                            onClick={handleCopy}
                            className="flex items-center gap-4 px-4 py-3 hover:bg-white/5 rounded-xl transition-all group"
                        >
                            <span className="material-symbols-outlined text-white/40 group-hover:text-white transition-colors">{copied ? 'done' : 'link'}</span>
                            <span className="font-bold text-sm">{copied ? 'Copied' : 'Copy Link'}</span>
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-16 h-16 rounded-2xl shadow-2xl flex items-center justify-center transition-all duration-500 overflow-hidden relative group ${isOpen ? 'bg-white text-black' : 'bg-primary text-white'
                    }`}
            >
                <div className="absolute inset-0 bg-white scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full opacity-10" />
                <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    className="material-symbols-outlined text-3xl relative z-10"
                >
                    {isOpen ? 'close' : 'ios_share'}
                </motion.span>

                {/* Pulse for call to action when closed */}
                {!isOpen && (
                    <div className="absolute inset-0 border-2 border-primary rounded-2xl animate-ping opacity-20 pointer-events-none" />
                )}
            </button>
        </div>
    );
}

