import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from 'fumadocs-ui/page';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { getMDXComponents } from '@/mdx-components';
import { SkillInstall } from '@/components/skill-install';
import { SkillSource } from '@/components/skill-source';
import { getAllSkillNames, getSkillMeta } from '@/lib/skills';
import { source } from '@/lib/source';

export default async function SkillPage(props: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await props.params;
  const skill = getSkillMeta(name);
  if (!skill) notFound();

  const mdxPage = source.getPage(['skills', name]);
  const MDXContent = mdxPage?.data.body;

  return (
    <DocsPage toc={mdxPage?.data.toc ?? []} full={mdxPage?.data.full}>
      <DocsTitle>{mdxPage?.data.title ?? skill.name}</DocsTitle>
      <DocsDescription>
        {mdxPage?.data.description ?? skill.description}
      </DocsDescription>
      <DocsBody>
        <SkillInstall name={name} />
        {MDXContent ? (
          <MDXContent
            components={getMDXComponents({
              a: createRelativeLink(source, mdxPage!),
            })}
          />
        ) : (
          <>
            <h3>Skill Source</h3>
            <SkillSource name={name} />
          </>
        )}
      </DocsBody>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return getAllSkillNames().map((name) => ({ name }));
}

export async function generateMetadata(props: {
  params: Promise<{ name: string }>;
}): Promise<Metadata> {
  const { name } = await props.params;
  const skill = getSkillMeta(name);
  if (!skill) notFound();

  const mdxPage = source.getPage(['skills', name]);
  return {
    title: mdxPage?.data.title ?? skill.name,
    description: mdxPage?.data.description ?? skill.description,
  };
}
