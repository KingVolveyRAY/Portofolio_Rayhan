import { getGitHubActivity } from '@/lib/github-activity';

export async function GET() {
  const data = await getGitHubActivity();
  const maxAge = data.source === 'live' ? 1800 : 60;
  return Response.json(data, {
    headers: { 'Cache-Control': 'public, max-age=0, s-maxage=' + maxAge + ', stale-while-revalidate=600' },
  });
}
