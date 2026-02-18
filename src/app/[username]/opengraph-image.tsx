import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'GitHub Wrapped 2025';
export const size = {
    width: 1200,
    height: 630,
};

export const contentType = 'image/png';

export default async function Image({ params }: { params: { username: string } }) {
    const { username } = params;

    // Fetch basic user info for the avatar
    const user = await fetch(`https://api.github.com/users/${username}`, {
        headers: {
            'Authorization': `Bearer ${process.env.GITHUB_TOKEN}`
        }
    }).then((res) => res.json());

    const avatarUrl = user.avatar_url || 'https://github.com/github.png';

    return new ImageResponse(
        (
            <div
                style={{
                    background: '#0a0a0f',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'sans-serif',
                    position: 'relative',
                }}
            >
                {/* Abstract Background Design */}
                <div style={{
                    position: 'absolute',
                    top: '-200px',
                    right: '-200px',
                    width: '600px',
                    height: '600px',
                    background: 'rgba(127, 13, 242, 0.2)',
                    filter: 'blur(100px)',
                    borderRadius: '50%',
                }} />
                <div style={{
                    position: 'absolute',
                    bottom: '-200px',
                    left: '-200px',
                    width: '600px',
                    height: '600px',
                    background: 'rgba(0, 245, 255, 0.1)',
                    filter: 'blur(100px)',
                    borderRadius: '50%',
                }} />

                {/* Grid Overlay */}
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                }} />

                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    zIndex: 10,
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    padding: '40px 60px',
                    borderRadius: '30px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    boxShadow: '0 0 50px rgba(0,0,0,0.5)',
                }}>
                    {/* Avatar */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={avatarUrl}
                        alt={username}
                        width="150"
                        height="150"
                        style={{
                            borderRadius: '50%',
                            border: '4px solid rgba(127, 13, 242, 0.5)',
                            boxShadow: '0 0 30px rgba(127, 13, 242, 0.3)',
                            marginBottom: '30px',
                        }}
                    />

                    <div style={{
                        fontSize: 60,
                        fontWeight: 900,
                        letterSpacing: '-2px',
                        marginBottom: '10px',
                        textTransform: 'uppercase',
                        background: 'linear-gradient(to right, #fff, #aaa)',
                        backgroundClip: 'text',
                        color: 'transparent',
                    }}>
                        {username}
                    </div>

                    <div style={{
                        fontSize: 30,
                        color: '#7f0df2',
                        fontWeight: 700,
                        letterSpacing: '8px',
                        textTransform: 'uppercase',
                        marginTop: '10px',
                        textShadow: '0 0 20px rgba(127, 13, 242, 0.5)',
                    }}>
                        2025 Wrapped
                    </div>
                </div>

                <div style={{
                    position: 'absolute',
                    bottom: '40px',
                    fontSize: 20,
                    color: 'rgba(255, 255, 255, 0.4)',
                    letterSpacing: '4px',
                    textTransform: 'uppercase',
                }}>
                    Detailed Analysis & Contribution DNA
                </div>
            </div>
        ),
        {
            ...size,
        }
    );
}
