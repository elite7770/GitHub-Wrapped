# 2025 GitHub Wrapped 🚀

A premium, cyberpunk-themed web application that generates a personalized "Year in Code" retrospective for any GitHub user. Built with Next.js 15, Tailwind CSS, and Framer Motion.

![GitHub Wrapped 2025 Preview](/public/preview-landing.svg)

<div align="center">
  <img src="/public/preview-landing.svg" width="48%" alt="Landing Page Preview" />
  <img src="/public/preview-dashboard.svg" width="48%" alt="Dashboard Preview" />
</div>

## ✨ Features

- **Real 2025 Data**: Analysis is strictly scoped to commits and activity from Jan 1, 2025 - Dec 31, 2025.
-   **Developer Persona**: Discover if you are "The Architect", "The Tinkerer", or "The Grinder" based on your actual 2025 coding behavior.
-   **Weekly Rhythm**: Interactive visualization of your commit patterns across the week (replacing generic heatmaps).
-   **Language DNA**: A historical stream of your tech stack evolution.
-   **Dynamic Social Cards**: Share your wrapped with a custom-generated Open Graph image featuring your avatar and stats.
-   **Neon Aesthetic**: Using a custom design system with glassmorphism and smooth animations.

## �️ Tech Stack

-   **Framework**: Next.js 15+ (App Router)
-   **Styling**: Tailwind CSS v4
-   **Animations**: Framer Motion
-   **Charts**: Nivo (Stream, Line, Radar)
-   **Data**: GitHub GraphQL API
-   **Optimization**: Dynamic OG Images (`next/og`)

## � Getting Started

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/github-wrapped-2025.git
    cd github-wrapped-2025
    ```

2.  **Install dependencies**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Configure Environment**
    Create a `.env.local` file in the root:
    ```env
    GITHUB_TOKEN=your_github_pat_here
    ```
    > **Note**: You need a GitHub Personal Access Token (PAT) with `read:user` and `read:org` scopes.

4.  **Run Development Server**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) to see the app.

## 📦 Deployment

This project is optimized for deployment on **Vercel**.

1.  Push your code to GitHub.
2.  Import the project into Vercel.
3.  Add your `GITHUB_TOKEN` in the Vercel Project Settings > Environment Variables.
4.  Deploy!

## 🔒 Privacy & Data

-   **No Database**: We do not store your data. All analysis happens on-the-fly.
-   **Secure Token**: Your GITHUB_TOKEN is only used server-side and never exposed to the client.

## � License

MIT License. Built for the developer community.
