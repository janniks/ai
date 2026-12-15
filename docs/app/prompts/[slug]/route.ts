import { getAllPromptSlugs, getPromptDoc } from '@/lib/prompts';

export const dynamic = 'force-static';
export const runtime = 'nodejs';

export function generateStaticParams() {
  const slugs = getAllPromptSlugs();
  return slugs.flatMap((slug) => [{ slug }, { slug: `${slug}.md` }]);
}

export async function GET(
  _request: Request,
  ctx: { params: Promise<{ slug: string }> },
) {
  const { slug } = await ctx.params;
  const clean = slug.endsWith('.md') ? slug.slice(0, -3) : slug;
  const doc = getPromptDoc(clean);

  if (!doc) {
    return new Response('Not found\n', { status: 404 });
  }

  return new Response(doc.raw, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
}
