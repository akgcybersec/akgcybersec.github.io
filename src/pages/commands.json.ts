import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { extractCommands } from '../lib/commands';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  );
  const index = extractCommands(posts);
  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json' },
  });
};
