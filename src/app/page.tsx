'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function Home() {
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      setLoading(true);
      router.push(`/${username.trim()}`);
    }
  };

  const exampleUsers = [
    { login: 'shadcn', label: 'The Architect' },
    { login: 'gaearon', label: 'The UI Engineer' },
    { login: 'leerob', label: 'The Visionary' }
  ];

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden bg-background-dark text-white">
      {/* Background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full -z-0 pointer-events-none" />

      <div className="container max-w-4xl mx-auto flex flex-col items-center relative z-10 pt-20 pb-40">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-[10px] font-bold tracking-[0.4em] text-primary uppercase mb-8 inline-block">
            2025 Digital Retrospective
          </span>

          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none mb-6 uppercase">
            2025<br />
            <span className="neon-glow text-primary">Wrapped</span>
          </h1>

          <p className="text-white/50 text-xl md:text-2xl font-light max-w-2xl mx-auto leading-relaxed">
            Decompile your contributions, visualize your architecture, and discover your developer persona.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="w-full max-w-xl"
        >
          <form onSubmit={handleSubmit} className="relative group">
            {/* Glow effect */}
            <div className="absolute inset-0 bg-primary/30 blur-2xl rounded-2xl group-hover:bg-primary/40 transition-all duration-500 opacity-0 group-hover:opacity-100" />

            <div className="relative glass-card p-2 rounded-2xl flex flex-col md:flex-row items-stretch md:items-center gap-2 border border-white/10 group-hover:border-primary/30 transition-all duration-500">
              <div className="flex-1 relative flex items-center min-h-[64px]">
                <span className="absolute left-6 text-white/40 font-bold text-sm tracking-tight pointer-events-none whitespace-nowrap">
                  github.com/
                </span>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="username"
                  className="w-full bg-transparent border-none pl-28 pr-6 py-5 text-lg focus:ring-0 text-white placeholder:text-white/10 font-bold outline-none"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading || !username.trim()}
                className="md:w-auto px-8 py-5 bg-primary hover:bg-primary/90 text-white font-black rounded-xl transition-all active:scale-95 disabled:opacity-50 disabled:active:scale-100 flex items-center justify-center gap-3 group/btn relative overflow-hidden shadow-[0_0_20px_rgba(127,13,242,0.4)]"
              >
                <span className="relative z-10 tracking-widest text-xs">REVEAL WRAPPED</span>
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin relative z-10" />
                ) : (
                  <span className="material-symbols-outlined relative z-10 text-xl transition-transform group-hover/btn:translate-x-1">arrow_forward</span>
                )}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700" />
              </button>
            </div>
          </form>

          <div className="mt-12 flex flex-col items-center">
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/30 mb-6">Explore Archetypes</span>
            <div className="flex flex-wrap justify-center gap-4">
              {exampleUsers.map((user) => (
                <button
                  key={user.login}
                  onClick={() => {
                    setUsername(user.login);
                    // Auto-submit would be nice but let's just set it or push directly
                    setLoading(true);
                    router.push(`/${user.login}`);
                  }}
                  className="px-6 py-3 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 hover:border-primary/30 transition-all text-xs font-bold tracking-widest text-white/60 hover:text-white group"
                >
                  <span className="text-white/20 group-hover:text-primary transition-colors mr-2">@</span>
                  {user.login}
                  <span className="ml-2 py-0.5 px-2 bg-white/5 rounded text-[8px] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">{user.label}</span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating decorative elements */}
      <div className="absolute bottom-10 left-10 hidden lg:block opacity-20">
        <div className="flex items-center gap-3 text-white/50 text-[10px] uppercase font-bold tracking-[0.4em]">
          <span className="w-12 h-px bg-white/20" />
          Secure Analysis v2.0
        </div>
      </div>

      <div className="absolute bottom-10 right-10 hidden lg:block opacity-20">
        <div className="flex items-center gap-3 text-white/50 text-[10px] uppercase font-bold tracking-[0.4em]">
          Built for the Digital Frontier
          <span className="w-12 h-px bg-white/20" />
        </div>
      </div>
    </main>
  );
}
