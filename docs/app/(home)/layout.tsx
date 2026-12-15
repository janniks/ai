import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions } from '@/lib/layout.shared';

export default function Layout({ children }: LayoutProps<'/'>) {
  const base = baseOptions();
  return (
    <div className="home-nav flex flex-1 flex-col">
      <HomeLayout
        {...base}
        nav={{
          ...base.nav,
          title: 'ai',
        }}
        links={[
          { text: 'Docs', url: '/docs' },
          { text: 'Skills', url: '/docs/skills' },
          { text: 'Prompts', url: '/docs/prompts' },
          { text: 'Ideas', url: '/docs/ideas' },
          { text: 'AGENTS.md', url: '/AGENTS.md' },
        ]}
      >
        {children}
      </HomeLayout>
    </div>
  );
}
