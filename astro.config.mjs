// The stillpost docs site (docs.stillpost.dev), built with Astro and
// Starlight. Content is in src/content/docs; the sidebar below is the
// site's structure.
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.stillpost.dev',
  integrations: [
    starlight({
      title: 'Stillpost Docs',
      description:
        'Using Stillpost, and implementing SPT/1, SPT/1.1 and PAMP: relays, clients and libraries.',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/stillpost' },
      ],
      sidebar: [
        { label: 'Start here', items: [{ label: 'Overview', link: '/' }] },
        {
          label: 'Using Stillpost',
          items: [{ label: 'Using Stillpost', slug: 'using' }],
        },
        {
          label: 'Protocol',
          items: [
            { label: 'The protocol family', slug: 'protocol' },
            {
              label: 'PAMP',
              items: [{ label: 'The PAMP drafts', slug: 'protocol/pamp' }],
            },
          ],
        },
        {
          label: 'Implementing',
          items: [
            { label: 'A relay', slug: 'implement/relay' },
            { label: 'A client', slug: 'implement/client' },
          ],
        },
        {
          label: 'Libraries',
          items: [{ label: 'The libraries', slug: 'libraries' }],
        },
        {
          label: 'Understanding',
          items: [
            { label: 'Architecture', slug: 'understand/architecture' },
            { label: 'Properties', slug: 'understand/properties' },
            { label: 'Threat model', slug: 'understand/threat-model' },
          ],
        },
        { label: 'FAQ', slug: 'faq' },
      ],
    }),
  ],
});
