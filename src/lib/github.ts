export interface GitHubUser {
  login: string;
  name: string;
  avatarUrl: string;
  createdAt: string;
  bio: string;
  followers: {
    totalCount: number;
  };
  repositories: {
    totalCount: number;
    nodes: Repository[];
  };
  contributionsCollection: {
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
    commitContributionsByRepository: Array<{
      contributions: {
        totalCount: number;
      };
      repository: {
        name: string;
        primaryLanguage: {
          name: string;
        } | null;
      };
    }>;
  };
  pinnedItems: {
    nodes: Repository[];
  };
}

export interface Repository {
  name: string;
  url: string;
  description: string;
  createdAt: string;
  primaryLanguage: {
    name: string;
  } | null;
  languages: {
    edges: Array<{
      size: number;
      node: {
        name: string;
        color: string;
      };
    }>;
  };
  stargazerCount: number;
  forkCount: number;
}

const GITHUB_GRAPHQL_API = 'https://api.github.com/graphql';

export async function fetchGitHubUser(username: string, year: number = 2025): Promise<GitHubUser> {
  const token = process.env.GITHUB_TOKEN;

  if (!token) {
    throw new Error('GITHUB_TOKEN is not configured');
  }

  const query = `
    query($username: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $username) {
        login
        name
        avatarUrl
        createdAt
        bio
        followers {
          totalCount
        }
        repositories(first: 100, orderBy: {field: CREATED_AT, direction: DESC}) {
          totalCount
          nodes {
            name
            description
            createdAt
            primaryLanguage {
              name
            }
            languages(first: 10, orderBy: {field: SIZE, direction: DESC}) {
              edges {
                size
                node {
                  name
                  color
                }
              }
            }
            stargazerCount
            forkCount
          }
        }
        contributionsCollection(from: $from, to: $to) {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                contributionCount
                date
                color
              }
            }
          }
          commitContributionsByRepository {
            contributions {
              totalCount
            }
            repository {
              name
              primaryLanguage {
                name
              }
            }
          }
        }
        pinnedItems(first: 6, types: REPOSITORY) {
          nodes {
            ... on Repository {
              name
              url
              description
              createdAt
              primaryLanguage {
                name
              }
              languages(first: 10, orderBy: {field: SIZE, direction: DESC}) {
                edges {
                  size
                  node {
                    name
                    color
                  }
                }
              }
              stargazerCount
              forkCount
            }
          }
        }
      }
    }
  `;

  const from = `${year}-01-01T00:00:00Z`;
  const to = `${year}-12-31T23:59:59Z`;

  const response = await fetch(GITHUB_GRAPHQL_API, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query,
      variables: { username, from, to },
    }),
  });

  if (!response.ok) {
    throw new Error(`GitHub API error: ${response.statusText}`);
  }

  const data = await response.json();

  if (data.errors) {
    const isNotFound = data.errors.some((err: any) => err.type === 'NOT_FOUND');
    if (isNotFound) {
      throw new Error('User not found');
    }
    throw new Error(`GraphQL errors: ${JSON.stringify(data.errors)}`);
  }

  if (!data.data?.user) {
    throw new Error('User not found');
  }

  return data.data.user;
}
