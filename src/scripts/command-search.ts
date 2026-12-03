export interface CommandEntry {
  id: string;
  label: string;
  code: string;
  lang: string;
  desc: string;
  postTitle: string;
  postUrl: string;
  series?: string;
  sectionText: string;
  sectionSlug: string;
  tags: string[];
}

export function rankCommands(index: CommandEntry[], query: string, limit = 50): CommandEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/).filter(Boolean);
  const scored: { c: CommandEntry; score: number }[] = [];

  for (const c of index) {
    const label = c.label.toLowerCase();
    const context = `${c.desc} ${c.sectionText}`.toLowerCase();
    const meta = `${c.postTitle} ${c.series ?? ''} ${c.tags.join(' ')}`.toLowerCase();
    const code = c.code.toLowerCase();

    let score = 0;
    let matchedAll = true;
    for (const t of terms) {
      let s = 0;
      if (label.includes(t)) s += 10;
      if (context.includes(t)) s += 5;
      if (meta.includes(t)) s += 4;
      if (code.includes(t)) s += 2;
      if (s === 0) {
        matchedAll = false;
        break;
      }
      score += s;
    }
    if (matchedAll) scored.push({ c, score });
  }

  scored.sort((a, b) => b.score - a.score || a.c.label.length - b.c.label.length);
  return scored.slice(0, limit).map((x) => x.c);
}
