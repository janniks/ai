import type { ComponentType, ReactNode } from 'react';
import type * as PageTree from 'fumadocs-core/page-tree';
import { DocsLayout, type DocsLayoutProps } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';
import { getAllPromptDocs } from '@/lib/prompts';
import { getAllSkillNames } from '@/lib/skills';
import { source } from '@/lib/source';

const Docs = DocsLayout as ComponentType<
  DocsLayoutProps & { children: ReactNode }
>;

function withDynamicPages(root: PageTree.Root): PageTree.Root {
  const skillNames = getAllSkillNames();
  const promptDocs = getAllPromptDocs();

  const patchNodes = (nodes: PageTree.Node[]): PageTree.Node[] =>
    nodes.map((node) => {
      if (node.type === 'folder' && node.index?.url === '/docs/skills') {
        const existing = new Map<string, PageTree.Node>();
        for (const child of node.children) {
          if (child.type === 'page') existing.set(child.url, child);
        }
        const children: PageTree.Node[] = skillNames.map((name) => {
          const url = `/docs/skills/${name}`;
          return existing.get(url) ?? { type: 'page', name, url };
        });
        return { ...node, children };
      }
      if (node.type === 'folder' && node.index?.url === '/docs/prompts') {
        const children: PageTree.Node[] = promptDocs.map((doc) => ({
          type: 'page',
          name: doc.title,
          url: doc.href,
        }));
        return { ...node, children };
      }
      if (node.type === 'folder') {
        return { ...node, children: patchNodes(node.children) };
      }
      return node;
    });

  return { ...root, children: patchNodes(root.children) };
}

export default function Layout({ children }: LayoutProps<'/docs'>) {
  return (
    <Docs tree={withDynamicPages(source.pageTree)} {...baseOptions()}>
      {children}
    </Docs>
  );
}
