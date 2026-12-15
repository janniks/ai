import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

/**
 * Shared layout configurations
 *
 * you can customise layouts individually from:
 * Home Layout: app/(home)/layout.tsx
 * Docs Layout: app/docs/layout.tsx
 */
export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          <img
            src="/logo.png"
            width={24}
            height={24}
            alt="Logo"
            style={{ borderRadius: 6 }}
          />
          ai
        </>
      ),
    },
    githubUrl: 'https://github.com/janniks/ai',
    // Keep links empty here so Fumadocs does not duplicate them in the /docs sidebar;
    // landing page nav links live in app/(home)/layout.tsx.
    links: [],
  };
}
