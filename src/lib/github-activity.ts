import 'server-only';

import type { GitHubActivity, PublicEvent, PublicRepository } from '@/data/github-activity';
import { githubAudit } from '@/data/github-audit';
import { profile } from '@/data/portfolio';

interface GitHubProfile { public_repos: number; followers: number }
interface GitHubRepo { name: string; language: string | null; stargazers_count: number; fork: boolean }
interface GitHubEvent { type: string; repo?: { name: string }; created_at: string }

const userPath = '/users/' + profile.handle;
const repoName = /^[\w.-]+$/;

async function readGitHub<T>(path: string): Promise<T | null> {
  const headers = new Headers({
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'Rayhan-Portfolio',
  });
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.set('Authorization', 'Bearer ' + token);
  try {
    const response = await fetch('https://api.github.com' + path, {
      headers,
      next: { revalidate: 1800 },
      signal: AbortSignal.timeout(4500),
    });
    return response.ok ? await response.json() as T : null;
  } catch {
    return null;
  }
}

export async function getGitHubActivity(): Promise<GitHubActivity> {
  const [account, listing, events] = await Promise.all([
    readGitHub<GitHubProfile>(userPath),
    readGitHub<GitHubRepo[]>(userPath + '/repos?per_page=100&sort=pushed&type=owner'),
    readGitHub<GitHubEvent[]>(userPath + '/events/public?per_page=12'),
  ]);
  const accountPresent = account && Number.isInteger(account.public_repos) && Number.isInteger(account.followers);
  const reposPresent = Array.isArray(listing);
  const eventsPresent = Array.isArray(events);

  if (!accountPresent && !reposPresent && !eventsPresent) return githubAudit;

  const repositories: PublicRepository[] = reposPresent
    ? listing.filter((repo) => repoName.test(repo.name) && Number.isInteger(repo.stargazers_count)).map((repo) => ({
        name: repo.name,
        language: repo.language,
        stars: repo.stargazers_count,
        fork: repo.fork,
      }))
    : githubAudit.repositories;

  const recent: PublicEvent[] = eventsPresent
    ? events.flatMap((event) => {
        const [owner, repository] = event.repo?.name?.split('/') ?? [];
        if (owner?.toLowerCase() !== profile.handle.toLowerCase() || !repository || !repoName.test(repository) || !Number.isFinite(Date.parse(event.created_at))) return [];
        return [{ kind: event.type, repository, at: event.created_at }];
      }).slice(0, 4)
    : githubAudit.recent;

  return {
    source: accountPresent && reposPresent && eventsPresent ? 'live' : 'partial',
    publicRepos: accountPresent ? account.public_repos : githubAudit.publicRepos,
    followers: accountPresent ? account.followers : githubAudit.followers,
    repositories,
    recent,
    checkedAt: new Date().toISOString(),
  };
}
