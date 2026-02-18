'use client';

export default function SkeletonLoader() {
    return (
        <div className="min-h-screen bg-background-dark flex flex-col items-center pt-32 px-6">
            <div className="container max-w-4xl mx-auto flex flex-col items-center">
                {/* Hero Skeleton */}
                <div className="text-center mb-20 w-full flex flex-col items-center">
                    <div className="w-40 h-40 rounded-full bg-white/5 animate-pulse mb-8 border border-white/10" />
                    <div className="h-20 bg-white/5 rounded-2xl w-full max-w-2xl mb-6 animate-pulse" />
                    <div className="h-6 bg-white/5 rounded-full w-64 animate-pulse opacity-50" />
                </div>

                {/* Card Skeleton */}
                <div className="glass-card rounded-3xl p-12 mb-20 w-full max-w-md aspect-[3/4] flex flex-col items-center justify-between border border-white/5">
                    <div className="h-4 w-24 bg-white/5 rounded-full animate-pulse" />
                    <div className="w-32 h-32 rounded-full bg-primary/10 animate-pulse blur-xl" />
                    <div className="h-10 bg-white/5 rounded-xl w-48 animate-pulse" />
                    <div className="h-4 bg-white/5 rounded-full w-full animate-pulse opacity-40" />
                </div>

                {/* Stats Grid Skeleton */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full mb-20 px-6">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="glass-card rounded-2xl p-8 h-48 flex flex-col justify-between border border-white/5">
                            <div className="size-10 bg-white/5 rounded-lg animate-pulse" />
                            <div className="space-y-2">
                                <div className="h-3 bg-white/5 rounded-full w-16 animate-pulse opacity-40" />
                                <div className="h-10 bg-white/5 rounded-xl w-24 animate-pulse" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Message */}
                <div className="flex flex-col items-center gap-4">
                    <div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                    <p className="text-[10px] uppercase font-bold tracking-[0.4em] text-white/30">Analyzing Architecture</p>
                </div>
            </div>
        </div>
    );
}

