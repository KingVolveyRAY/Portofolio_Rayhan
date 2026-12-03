export interface PublicRepository {
  name: string;
  language: string | null;
  stars: number;
  fork: boolean;
}

export interface PublicEvent {
  kind: string;
  repository: string;
  at: string;
}

export interface GitHubActivity {
  source: 'live' | 'partial' | 'snapshot';
  publicRepos: number;
  followers: number;
  repositories: PublicRepository[];
  recent: PublicEvent[];
  checkedAt: string;
}
