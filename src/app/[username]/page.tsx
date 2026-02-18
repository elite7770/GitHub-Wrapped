'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ArchetypeCard from '@/components/ArchetypeCard';
import Stats from '@/components/Stats';
import RepoList from '@/components/RepoList';
import ContributionGraph from '@/components/ContributionGraph';
import LanguageStream from '@/components/LanguageStream';
import ActivityPulseChart from '@/components/ActivityPulseChart';
import SkeletonLoader from '@/components/SkeletonLoader';
import Achievements from '@/components/Achievements';
import SummaryCard from '@/components/SummaryCard';
import ShareButton from '@/components/ShareButton';
import { AnalysisResult } from '@/lib/analysis';

interface UserData {
    user: {
        login: string;
        name: string;
        avatarUrl: string;
        createdAt: string;
        bio: string;
    };
    analysis: AnalysisResult;
}

export default function UserWrapped() {
    const params = useParams();
    const username = params.username as string;
    const [data, setData] = useState<UserData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchData() {
            try {
                setLoading(true);
                setError(null);

                const response = await fetch(`/api/analyze?username=${username}&year=2025`);

                if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(errorData.error || 'Failed to fetch data');
                }

                const result = await response.json();
                setData(result);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'An error occurred');
            } finally {
                setLoading(false);
            }
        }

        if (username) {
            fetchData();
        }
    }, [username]);

    if (loading) {
        return <SkeletonLoader />;
    }

    if (error) {
        return (
            <main className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden bg-background-dark text-white">
                <Header />
                <div className="text-center max-w-md relative z-10 glass-card p-12 rounded-3xl border-red-500/20">
                    <div className="text-7xl mb-6">⚠️</div>
                    <h1 className="text-4xl font-black mb-4">Error</h1>
                    <p className="text-white/60 mb-8">
                        {error === 'User not found'
                            ? `We couldn't find a GitHub user named "${username}".`
                            : error}
                    </p>
                    <Link
                        href="/"
                        className="inline-block px-8 py-4 bg-primary rounded-xl font-bold text-lg hover:opacity-90 transition-opacity"
                    >
                        Return Home
                    </Link>
                </div>
            </main>
        );
    }

    if (!data) return null;

    return (
        <main className="relative min-h-screen bg-background-dark text-white scroll-smooth">
            <Header />

            <div className="relative z-10 pb-20">
                <div id="archetype">
                    <Hero user={data.user} />
                    <ArchetypeCard archetype={data.analysis.archetype} />
                </div>

                <div id="stats">
                    <Stats stats={data.analysis.stats} />
                </div>

                <div id="pulse">
                    <ActivityPulseChart data={data.analysis.activityPulse} />
                </div>

                <div id="stack">
                    <LanguageStream data={data.analysis.languageDNA} />
                </div>

                <div id="merits">
                    <Achievements achievements={data.analysis.achievements} />
                </div>

                <RepoList repos={data.analysis.pinnedRepos} />
                <ContributionGraph data={data.analysis.contributionCalendar} />

                <SummaryCard data={data.analysis} username={data.user.login} />

                <ShareButton
                    username={data.user.login}
                    archetype={data.analysis.archetype.name}
                    stats={{
                        totalRepos: data.analysis.stats.totalRepos,
                        topLanguage: data.analysis.stats.topLanguages[0]?.name || 'Code'
                    }}
                />

                {/* Footer */}
                <footer className="py-12 text-center border-t border-white/5 bg-background-dark/50 backdrop-blur-sm mt-20">
                    <div className="container mx-auto px-6">
                        <div className="flex flex-col items-center gap-4">
                            <p className="text-[10px] uppercase tracking-[0.2em] text-white/30">
                                Generated by GitHub Wrapped
                            </p>
                            <div className="flex justify-center gap-6 text-xs font-bold text-white/40 tracking-widest uppercase">
                                <Link href="/" className="hover:text-primary transition-colors">Start New</Link>
                                <span>•</span>
                                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Star on GitHub</a>
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </main>
    );
}
