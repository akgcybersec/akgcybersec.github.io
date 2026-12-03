import GithubSlugger from 'github-slugger';
import type { CollectionEntry } from 'astro:content';
import type { CommandEntry } from '../scripts/command-search';

const COMMAND_LANGS = new Set([
  'powershell', 'ps', 'ps1', 'pwsh',
  'bash', 'sh', 'shell', 'zsh', 'console',
  'cmd', 'bat', 'batch',
]);

function stripMd(s: string): string {
  return s
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .trim();
}

function firstCommandLine(lines: string[]): string {
  const nonBlank = lines.map((l) => l.trim()).filter(Boolean);
  const real = nonBlank.find((l) => !l.startsWith('#') && !l.startsWith('<#'));
  const pick = real ?? nonBlank[0] ?? '';
  return pick.length > 140 ? pick.slice(0, 137) + '...' : pick;
}

export function extractCommands(posts: CollectionEntry<'blog'>[]): CommandEntry[] {
  const out: CommandEntry[] = [];

  for (const post of posts) {
    if (post.data.draft) continue;
    const slugger = new GithubSlugger();
    const lines = post.body.split('\n');
    let sectionText = '';
    let sectionSlug = '';
    let lastProse = '';
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      const heading = line.match(/^(#{2,3})\s+(.*)$/);
      if (heading) {
        const clean = stripMd(heading[2]);
        sectionText = clean;
        sectionSlug = slugger.slug(clean);
        lastProse = '';
        i++;
        continue;
      }

      const fence = line.match(/^```(\w+)?/);
      if (fence) {
        const lang = (fence[1] ?? '').toLowerCase();
        const buf: string[] = [];
        i++;
        while (i < lines.length && !/^```/.test(lines[i])) {
          buf.push(lines[i]);
          i++;
        }
        i++; // skip closing fence

        if (COMMAND_LANGS.has(lang)) {
          const code = buf.join('\n').replace(/\s+$/, '');
          const label = firstCommandLine(buf);
          if (label) {
            out.push({
              id: `${post.id}-${out.length}`,
              label,
              code,
              lang,
              desc: stripMd(lastProse),
              postTitle: post.data.title,
              postUrl: `/blog/${post.id}/`,
              series: post.data.seriesTitle,
              sectionText,
              sectionSlug,
              tags: post.data.tags ?? [],
            });
          }
        }
        lastProse = '';
        continue;
      }

      const t = line.trim();
      if (t) lastProse = t;
      i++;
    }
  }

  return out;
}
