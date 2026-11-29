# NeuroTechX website

The [NeuroTechX website](https://neurotechx.org/) brings together community chapters and student clubs, neurotechnology education, open-source projects, events, news, and career resources. It runs on Next.js App Router, React, and TypeScript. Pages combine content maintained in this repository with data fetched from external services.

## Run locally

With Node.js and npm installed, run:

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Use `npm run lint` for linting and `npm run build` to check the production build. Use `npm start` to serve that build locally.

To enable external integrations locally, set these server-side variables in `.env.local`. On Vercel, configure them for the deployment environments that need live data.

| Variable | Used by |
| --- | --- |
| `YOUTUBE_API_KEY` | YouTube Data API v3 calls for partner uploads and the NeuroTechX webinar archive |
| `GITHUB_TOKEN` | Authenticated GitHub API requests for project discovery |

## Repository organization

| Location | What to edit there |
| --- | --- |
| [`src/app/[lang]/`](src/app/%5Blang%5D) | Page routes and layouts, including Community, Learn, Education, Projects, Ecosystem, Events, and Jobs |
| [`src/i18n/`](src/i18n) | English and French navigation, page copy, public route names, and metadata helpers |
| [`src/components/`](src/components) | Shared navigation, page components, and interactive views |
| [`src/content/`](src/content) | Learn lessons, handbook and Dockit content, and site announcements |
| [`src/data/`](src/data) | Curated records such as funding opportunities, job sources, posted jobs, and student clubs |
| [`src/lib/`](src/lib) | External data integrations, content loaders, and shared data logic |
| [`public/`](public) and [`src/assets/`](src/assets) | Static files and imported assets |
| [`scripts/`](scripts) and [`.github/workflows/`](.github/workflows) | Data checks, content sync, and build scripts for Learn assets |
| [`next.config.mjs`](next.config.mjs) | Legacy redirects, security headers, and build configuration |

English pages use root-level URLs such as `/events`. French pages use translated URLs such as `/fr/evenements`. [`src/proxy.ts`](src/proxy.ts) maps both to the shared page under `src/app/[lang]/`. When adding a page, update the route mappings and translated copy as needed, use the shared `LocaleLink` component for internal navigation, and check both language URLs.

## What updates automatically

Server-side loaders fetch external data. Routes that export `revalidate` use Next.js incremental static regeneration, so the interval determines when a cached page becomes eligible for refresh. Repository content updates with a deployment.

| Section | Source and refresh | Where to make changes |
| --- | --- | --- |
| [Industry webinars](https://neurotechx.org/education/webinars) | Recent uploads from partner channels and a separate NeuroTechX archive playlist. The page revalidates daily. | Edit the channel IDs or archive playlist ID in the [webinars page](src/app/%5Blang%5D/education/webinars/page.tsx). The [YouTube loader](src/lib/youtube.ts) fetches up to five uploads per partner and orders them newest first. |
| [Open-source projects](https://neurotechx.org/projects) | GitHub repository metadata and community discovery. The page revalidates hourly. | Update featured repositories and discovery logic in [`src/lib/github.ts`](src/lib/github.ts). Tag a community repository with the `neurotechx` topic to make it discoverable. |
| [News](https://neurotechx.org/news) and [RSS](https://neurotechx.org/feed.xml) | Site announcements, Content Lab posts from Medium, and NeuroTechX Bluesky posts. Both revalidate every 30 minutes. | Add a site announcement in [`src/content/news.ts`](src/content/news.ts). The shared [news loader](src/lib/news.ts) merges the three sources. |
| [Reports](https://neurotechx.org/reports) | External RSS feeds. The page revalidates hourly. | Update the report feed list in [`src/lib/rss.ts`](src/lib/rss.ts). |
| [Jobs](https://neurotechx.org/jobs) | External job boards and manually posted jobs. The page revalidates every four hours. | Update [job sources](src/data/job-sources.json) or [posted jobs](src/data/posted-jobs.json). The [weekly board check](.github/workflows/check-job-boards.yml) reports source failures in a GitHub issue. |
| [Events](https://neurotechx.org/events) | The page links to the NeuroTechX Luma calendar and displays a curated conference and hackathon list. | Manage registrations in Luma and update the site’s listings in [`src/lib/events.ts`](src/lib/events.ts). |
| [Volunteer handbook](https://neurotechx.org/handbook) | Markdown synced from the NTX-dockit and NTX-handbook repositories. | Edit the upstream content. The [daily sync workflow](.github/workflows/sync-dockit.yml) opens a pull request when it finds updates. |

For lessons and interactive labs, start with the [Learn contributor guide](docs/learn-contributor-guide.md). It explains where to add content and how to preview it.

## Deployment and troubleshooting

The site is deployed on Vercel. Use a preview deployment to check both language variants of changed pages and confirm that any external sources load with the preview environment’s credentials. For a missing feed, check the deployment logs for the relevant loader and verify its API credentials, quota, and upstream response. For an empty partner grid, start with the YouTube loader’s per-channel HTTP status and confirm that the configured channels still have public uploads.

### Salt Lake City chapter

Chapter leads update the mission, community, education, networking, join, and contact sections in `NeuroTechX/neurotechslc`'s `index.md`. Add local news in `_posts/` using Jekyll's dated Markdown filename format. The .org page shows the three latest published posts as plain text.

The **Sync Salt Lake City chapter** workflow opens a content pull request when the imported fields or posts change. Set the website repository's `CHAPTER_SOURCE_TOKEN` Actions secret to a credential with read-only Contents access to the private chapter repository, then run the workflow from the Actions tab to verify access. Merging the content pull request publishes the update with the next site deployment.

### Chapter and student club websites

Start with the [chapter template](https://github.com/NeuroTechX/ntx-chapter-site-template) or the [student club template](https://github.com/NeuroTechX/ntx-student-club-site-template). Each starter serves a standalone website from its own public `community.json`. Register a group with the .org maintainers to have its site linked or its content imported.

[NeuroTechSF](https://github.com/NeuroTechX/neurotechsf-site) is the first chapter using that format. The **Sync San Francisco chapter** workflow fetches its public data and opens a content pull request when the page changes.
