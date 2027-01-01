import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../config/site';

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('llms.txt requires `site` to be set in astro.config.mjs');
  const base = site.toString().replace(/\/$/, '');

  const posts = (await getCollection('writing', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  );

  const projects = (await getCollection('projects')).sort(
    (a, b) => a.data.order - b.data.order
  );

  const nowEntries = await getCollection('now');
  const current = nowEntries[0];

  const lines: string[] = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    '## Pages',
    '',
    `- [Home](${base}/): Hero, about, featured projects, and latest writing posts.`,
    `- [Projects](${base}/projects/): All projects with descriptions, tech stack, and links.`,
    `- [Writing](${base}/writing/): Devlog posts on backend engineering, tooling, and systems.`,
    '',
    '## Writing',
    '',
    ...posts.map((post) => {
      const tags = post.data.tags.join(', ');
      return `- [${post.data.title}](${base}/writing/${post.id}/): Tags: ${tags}.`;
    }),
    '',
    '## Projects',
    '',
    ...projects.map((project) => {
      const url = project.data.liveUrl ?? project.data.githubUrl ?? '';
      const link = url ? `[${project.data.name}](${url})` : project.data.name;
      return `- ${link}: ${project.data.description} Status: ${project.data.status}.`;
    }),
  ];

  if (current) {
    const stack = current.data.stack.join(', ');
    lines.push('', '## Currently building', '');
    lines.push(
      `- ${current.data.project} — ${current.data.description}. Stack: ${stack}. Status: ${current.data.status}.`
    );
  }

  lines.push('', '## Contact', '');
  lines.push(`- Email: ${SITE.email}`);
  lines.push(`- GitHub: ${SITE.github}`);
  lines.push(`- LinkedIn: ${SITE.linkedin}`);
  lines.push(`- YouTube: ${SITE.youtube}`);

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
