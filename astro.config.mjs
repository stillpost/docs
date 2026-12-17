// The stillpost docs site (docs.stillpost.dev), built with Astro and
// Starlight. Written content is in src/content/docs; the normative texts
// under src/content/docs/specs are synced from the protocol repository at
// build time (scripts/sync-specs.mjs), so the sidebar's specification
// entries are built from what the sync produced.
import { existsSync, readdirSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const ACRONYMS = {
  ble: 'BLE',
  lora: 'LoRa',
  https: 'HTTPS',
  sframe: 'SFrame',
  'envelopefile': 'Envelope files',
  'stillcode': 'Stillcode',
  'architecture': 'Architecture',
  'properties': 'Properties',
  'performance': 'Performance',
  'threshold': 'Threshold',
  'onion': 'Onion',
  'core': 'Core',
  'relay': 'Relay',
  'locator': 'Locator',
  'devices': 'Devices',
  'rooms': 'Rooms',
  'groups': 'Groups',
  'calls': 'Calls',
  'content': 'Content',
  'direct': 'Direct',
  'shaping': 'Shaping',
};

const drafts = existsSync('src/content/docs/specs/pamp')
  ? readdirSync('src/content/docs/specs/pamp')
      .filter((f) => f.endsWith('.md') && f !== 'index.mdx')
      .map((f) => f.replace(/\.md$/, ''))
      .sort()
  : [];
const draftLabel = (slug) =>
  `${ACRONYMS[slug] || slug[0].toUpperCase() + slug.slice(1)} (-00)`;

export default defineConfig({
  site: 'https://docs.stillpost.dev',
  // The old implementation URLs keep working.
  redirects: {
    '/implement/relay': '/guides/pamp/relay',
    '/implement/client': '/guides/pamp/client',
  },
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
          label: 'Specifications',
          items: [
            { label: 'All versions', slug: 'specs' },
            { label: 'SPT/1 (Amanita)', slug: 'specs/spt-1' },
            { label: 'SPT/1.1 (Boletus)', slug: 'specs/spt-1-1' },
            {
              label: 'PAMP (-00)',
              items: [
                { label: 'About PAMP', slug: 'specs/pamp' },
                ...drafts.map((d) => ({ label: draftLabel(d), slug: `specs/pamp/${d}` })),
              ],
            },
          ],
        },
        {
          label: 'Protocol',
          items: [
            { label: 'The protocol family', slug: 'protocol' },
            { label: 'PAMP notes', slug: 'protocol/pamp' },
            { label: 'SPT/1 and SPT/1.1 notes', slug: 'protocol/spt' },
          ],
        },
        {
          label: 'Guides',
          items: [
            {
              label: 'PAMP',
              items: [
                { label: 'Implementing a relay', slug: 'guides/pamp/relay' },
                { label: 'Implementing a client', slug: 'guides/pamp/client' },
              ],
            },
            {
              label: 'SPT/1',
              items: [
                { label: 'Relay', slug: 'guides/spt-1/relay' },
                { label: 'Client', slug: 'guides/spt-1/client' },
              ],
            },
            {
              label: 'SPT/1.1',
              items: [
                { label: 'Relay', slug: 'guides/spt-1-1/relay' },
                { label: 'Client', slug: 'guides/spt-1-1/client' },
              ],
            },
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
        { label: 'Contribute', slug: 'contribute' },
      ],
    }),
  ],
});
