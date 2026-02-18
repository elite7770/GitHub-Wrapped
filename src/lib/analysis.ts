import { GitHubUser, Repository } from './github';

export interface Archetype {
    name: string;
    description: string;
    emoji: string;
    traits: string[];
}

export interface LanguageDNA {
    year: number;
    [language: string]: number | string;
}

export interface ActivityPulse {
    hour: number;
    label: string;
    commits: number;
}

export interface Achievement {
    id: string;
    title: string;
    description: string;
    icon: string;
    rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
}

export interface AnalysisResult {
    archetype: Archetype;
    languageDNA: LanguageDNA[];
    activityPulse: ActivityPulse[];
    achievements: Achievement[];
    contributionCalendar: {
        totalContributions: number;
        weeks: Array<{
            contributionDays: Array<{
                contributionCount: number;
                date: string;
                color: string;
            }>;
        }>;
    };
    pinnedRepos: Repository[];
    stats: {
        totalRepos: number;
        totalStars: number;
        totalCommits: number;
        yearsOnGitHub: number;
        topLanguages: Array<{ name: string; percentage: number }>;
    };
}

export function getArchetype(user: GitHubUser): Archetype {
    // 2025 Specific Analysis
    const totalSemVerStars = user.repositories.nodes.reduce((sum, repo) => sum + repo.stargazerCount, 0); // Still API limited to all-time

    // Calculate 2025 Active Repos (repos committed to in 2025)
    const activeRepos2025 = user.contributionsCollection.commitContributionsByRepository.map(c => c.repository.name).length;

    // Calculate 2025 Language Diversity
    const languages2025 = new Set(
        user.contributionsCollection.commitContributionsByRepository
            .map(c => c.repository.primaryLanguage?.name)
            .filter(Boolean)
    );
    const languageDiversity = languages2025.size;

    const totalCommits2025 = user.contributionsCollection.contributionCalendar.totalContributions;

    // The Architect: High detailed work, diverse stack, significant output
    if (totalCommits2025 > 1000 && languageDiversity > 4 && activeRepos2025 > 5) {
        return {
            name: 'The Architect',
            description: 'You constructed complex systems in 2025. Your code was a blueprint for excellence.',
            emoji: '🏛️',
            traits: ['Strategic', 'System Designer', 'High Output']
        };
    }

    // The Tinkerer: Many active repos, high diversity, maybe lower commits per repo
    if (activeRepos2025 > 10 && languageDiversity > 6) {
        return {
            name: 'The Tinkerer',
            description: '2025 was a year of exploration. You touched every corner of the tech stack.',
            emoji: '🔧',
            traits: ['Experimental', 'Polyglot', 'Curious']
        };
    }

    // The Specialist: Few languages, high commits
    if (languageDiversity <= 3 && totalCommits2025 > 500) {
        return {
            name: 'The Specialist',
            description: 'You mastered your craft in 2025 with laser focus. Depth over breadth.',
            emoji: '🎯',
            traits: ['Expert', 'Focused', 'Detail-Oriented']
        };
    }

    // The Collaborator: (Hard to measure without PRs, using Followers/Stars as proxy for "Community")
    if (user.followers.totalCount > 50 && totalCommits2025 > 200) {
        return {
            name: 'The Collaborator',
            description: 'You were a community pillar in 2025. Your code brought people together.',
            emoji: '🤝',
            traits: ['Team Player', 'Community', 'Connector']
        };
    }

    // The Grinder: High commits, steady
    if (totalCommits2025 > 800) {
        return {
            name: 'The Grinder',
            description: 'Limitless energy in 2025. You pushed code every single day.',
            emoji: '⚡',
            traits: ['Relentless', 'Productive', 'Machine']
        };
    }


    // The Rising Star: New but active
    const yearsOnGitHub = new Date().getFullYear() - new Date(user.createdAt).getFullYear();
    if (yearsOnGitHub <= 2 && user.repositories.totalCount > 10) {
        return {
            name: 'The Rising Star',
            description: 'You burst onto the scene with energy and passion. The future is yours.',
            emoji: '⭐',
            traits: ['Energetic', 'Fast Growth', 'Ambitious']
        };
    }

    // The Veteran: Long tenure
    if (yearsOnGitHub > 5) {
        return {
            name: 'The Veteran',
            description: 'You\'ve seen it all. Your experience is invaluable.',
            emoji: '🎖️',
            traits: ['Experienced', 'Reliable', 'Wise']
        };
    }

    // Default: The Builder
    return {
        name: 'The Builder',
        description: 'You create with purpose. Every commit is a step forward.',
        emoji: '🛠️',
        traits: ['Consistent', 'Productive', 'Pragmatic']
    };
}

export function analyzeLanguages(user: GitHubUser): LanguageDNA[] {
    const languagesByYear: Map<number, Map<string, number>> = new Map();

    user.repositories.nodes.forEach(repo => {
        const year = new Date(repo.createdAt).getFullYear();

        if (!languagesByYear.has(year)) {
            languagesByYear.set(year, new Map());
        }

        const yearMap = languagesByYear.get(year)!;

        // Aggregate language sizes
        repo.languages.edges.forEach(({ size, node }) => {
            const currentSize = yearMap.get(node.name) || 0;
            yearMap.set(node.name, currentSize + size);
        });
    });

    // Convert to array format for Nivo
    const result: LanguageDNA[] = [];

    languagesByYear.forEach((languages, year) => {
        const yearData: LanguageDNA = { year };

        languages.forEach((size, language) => {
            yearData[language] = size;
        });

        result.push(yearData);
    });

    return result.sort((a, b) => a.year - b.year);
}

export function analyzeActivity(user: GitHubUser): ActivityPulse[] {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const activity = days.map((day, index) => ({
        hour: index, // reusing 'hour' key for index to match interface, but represents day
        label: day,
        commits: 0
    }));

    user.contributionsCollection.contributionCalendar.weeks.forEach(week => {
        week.contributionDays.forEach(day => {
            const date = new Date(day.date);
            const dayIndex = date.getUTCDay();
            activity[dayIndex].commits += day.contributionCount;
        });
    });

    return activity;
}

export function calculateAchievements(user: GitHubUser, stats: any): Achievement[] {
    const achievements: Achievement[] = [];

    // Polyglot
    if (stats.topLanguages.length >= 5) {
        achievements.push({
            id: 'polyglot',
            title: 'Polyglot',
            description: 'Mastered 5 or more languages across your journey.',
            icon: 'translate',
            rarity: 'Epic'
        });
    }

    // Star Magnet
    if (stats.totalStars >= 50) {
        achievements.push({
            id: 'star_magnet',
            title: 'Star Magnet',
            description: 'Acquired over 50 stars on repositories.',
            icon: 'star',
            rarity: 'Rare'
        });
    }

    // Marathoner
    if (stats.totalCommits >= 500) {
        achievements.push({
            id: 'marathoner',
            title: 'Marathoner',
            description: 'Pushed over 500 commits. Unstoppable momentum.',
            icon: 'speed',
            rarity: 'Epic'
        });
    }

    // Early Adopter
    if (stats.yearsOnGitHub >= 8) {
        achievements.push({
            id: 'veteran_builder',
            title: 'Veteran Builder',
            description: 'Forged in the early days of the digital frontier.',
            icon: 'history_edu',
            rarity: 'Legendary'
        });
    }

    // Open Source Guardian
    const totalForks = user.repositories.nodes.reduce((sum, r) => sum + r.forkCount, 0);
    if (totalForks > 20) {
        achievements.push({
            id: 'oss_guardian',
            title: 'OSS Guardian',
            description: 'Your projects have been forked over 20 times.',
            icon: 'security',
            rarity: 'Rare'
        });
    }

    return achievements;
}

export function analyzeUser(user: GitHubUser): AnalysisResult {
    const archetype = getArchetype(user);
    const languageDNA = analyzeLanguages(user);
    const activityPulse = analyzeActivity(user);

    // Calculate top languages based on 2025 contributions
    const languageTotals = new Map<string, number>();

    // We use commitContributionsByRepository to get languages from repos active in 2025
    user.contributionsCollection.commitContributionsByRepository.forEach(item => {
        const lang = item.repository.primaryLanguage?.name;
        const count = item.contributions.totalCount;

        if (lang) {
            const current = languageTotals.get(lang) || 0;
            // Weigh by commit count as a proxy for "usage amount" in 2025
            languageTotals.set(lang, current + count);
        }
    });

    const totalSize = Array.from(languageTotals.values()).reduce((a, b) => a + b, 0);

    const topLanguages = Array.from(languageTotals.entries())
        .map(([name, count]) => ({
            name,
            percentage: totalSize > 0 ? Math.round((count / totalSize) * 100) : 0
        }))
        .sort((a, b) => b.percentage - a.percentage)
        .slice(0, 5);

    const yearsOnGitHub = new Date().getFullYear() - new Date(user.createdAt).getFullYear();

    const stats = {
        totalRepos: user.repositories.totalCount,
        totalStars: user.repositories.nodes.reduce((sum, repo) => sum + repo.stargazerCount, 0),
        totalCommits: user.contributionsCollection.contributionCalendar.totalContributions,
        yearsOnGitHub,
        topLanguages,
        year: 2025
    };

    const achievements = calculateAchievements(user, stats);

    return {
        archetype,
        languageDNA,
        activityPulse,
        achievements,
        contributionCalendar: user.contributionsCollection.contributionCalendar,
        pinnedRepos: user.pinnedItems.nodes.length > 0
            ? user.pinnedItems.nodes
            : user.repositories.nodes.sort((a, b) => b.stargazerCount - a.stargazerCount).slice(0, 6),
        stats
    };
}

