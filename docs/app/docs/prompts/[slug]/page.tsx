import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from 'fumadocs-ui/page';
import { DynamicCodeBlock } from 'fumadocs-ui/components/dynamic-codeblock';
import { Copy } from '@/components/copy';
import { getAllPromptSlugs, getPromptDoc } from '@/lib/prompts';

export default async function PromptPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const doc = getPromptDoc(slug);
  if (!doc) notFound();

  const toc = doc.sections.map((s) => ({
    title: s.title,
    url: `#${s.slug}`,
    depth: 2,
  }));

  return (
    <DocsPage toc={toc}>
      <DocsTitle>{doc.title}</DocsTitle>
      <DocsDescription>
        Composable sections in prompts/{doc.slug}.md — copy a whole-file ref or
        any single section for agent-lock.
      </DocsDescription>
      <DocsBody>
        <div className="not-prose mt-4 mb-8 flex flex-wrap items-center justify-between gap-3 rounded-[22px] bg-fd-foreground/[0.04] p-3.5 dark:bg-fd-foreground/[0.06]">
          <Copy
            text={doc.githubRef}
            className="rounded-lg px-2.5 py-1 text-[12px]"
          />
          <a
            href={doc.rawUrl}
            className="rounded-lg bg-fd-foreground/[0.05] px-2.5 py-1 font-mono text-[12px] text-fd-foreground/75 transition-colors duration-150 hover:bg-fd-foreground/[0.09] hover:text-fd-foreground dark:bg-fd-foreground/[0.08] dark:hover:bg-fd-foreground/[0.13]"
          >
            {doc.rawUrl}
          </a>
        </div>

        <div className="not-prose space-y-8">
          {doc.sections.map((section) => (
            <section
              key={section.slug}
              id={section.slug}
              className="scroll-mt-24 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-semibold tracking-tight text-fd-foreground">
                  {section.title}
                </h2>
                <Copy
                  text={section.githubRef}
                  label={`#${section.slug}`}
                  compact
                />
              </div>
              <div className="skill-source-wrap">
                <DynamicCodeBlock lang="md" code={section.raw} />
              </div>
            </section>
          ))}
        </div>
      </DocsBody>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return getAllPromptSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const doc = getPromptDoc(slug);
  if (!doc) notFound();

  return {
    title: doc.title,
    description: `Composable prompt snippets: ${doc.summary}.`,
  };
}
