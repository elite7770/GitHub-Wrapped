import { NextRequest, NextResponse } from 'next/server';
import { fetchGitHubUser } from '@/lib/github';
import { analyzeUser } from '@/lib/analysis';

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const username = searchParams.get('username');

        if (!username) {
            return NextResponse.json(
                { error: 'Username is required' },
                { status: 400 }
            );
        }

        const year = parseInt(searchParams.get('year') || '2025');

        // Fetch user data from GitHub
        const userData = await fetchGitHubUser(username, year);

        // Analyze the data
        const analysis = analyzeUser(userData);

        return NextResponse.json({
            user: {
                login: userData.login,
                name: userData.name,
                avatarUrl: userData.avatarUrl,
                createdAt: userData.createdAt,
                bio: userData.bio,
            },
            analysis,
        });
    } catch (error) {
        console.error('Analysis error:', error);

        if (error instanceof Error) {
            if (error.message.includes('User not found')) {
                return NextResponse.json(
                    { error: 'User not found' },
                    { status: 404 }
                );
            }

            return NextResponse.json(
                { error: error.message },
                { status: 500 }
            );
        }

        return NextResponse.json(
            { error: 'An unexpected error occurred' },
            { status: 500 }
        );
    }
}
