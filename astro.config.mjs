// The stillpost docs site (docs.stillpost.dev), built with Astro and
// Starlight.
//
// There are no shared pages: every page belongs to one protocol version,
// under /<version>/ (written pages), /specs/<version>/ (normative text,
// synced from the protocol repository at build time by
// scripts/sync-specs.mjs) or /guides/<version>/ (implementation guides).
// The version picker switches the version segment of the path.
//
// Starlight has no built-in versioning (Docusaurus does), so the sidebar
// is generated here from the content tree: one group per version, each
// holding that version's own items only.
import { existsSync, readdirSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const VERSIONS = [
  { id: 'pamp', label: 'PAMP (draft -00)' },
  { id: 'spt-1-1', label: 'SPT/1.1 (Boletus)' },
  { id: 'spt-1', label: 'SPT/1 (Amanita)' },
];

const LABELS = {
  index: 'Start here',
  using: 'Using Stillpost',
  libraries: 'The libraries',
  faq: 'FAQ',
  contribute: 'Contribute',
  protocol: 'The protocol family',
  pamp: 'PAMP in detail',
  spt: 'SPT notes',
  architecture: 'Architecture',
  properties: 'Properties',
  'threat-model': 'Threat model',
  relay: 'Implementing a relay',
  client: 'Implementing a client',
  ble: 'BLE',
  lora: 'LoRa',
  https: 'HTTPS',
  core: 'Core',
  'envelopefile': 'Envelope files',
  'stillcode': 'Stillcode',
  'architecture-00': 'Architecture',
};
const label = (stem) =>
  stem === 'index'
    ? 'Overview'
    : LABELS[stem] || stem[0].toUpperCase() + stem.slice(1).replace(/-00$/, '') + (/00$/.test(stem) ? ' (-00)' : '');

// One version's pages under a directory, index first.
function tree(dir, slugRoot) {
  const entries = [];
  const walk = (d, prefix) => {
    let list = [];
    try {
      list = readdirSync(d, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of list.sort((a, b) => a.name.localeCompare(b.name))) {
      const p = `${d}/${e.name}`;
      if (e.isDirectory()) walk(p, `${prefix}${e.name}/`);
      else if (/\.mdx?$/.test(e.name)) {
        const stem = e.name.replace(/\.mdx?$/, '');
        const slug = stem === 'index' ? prefix.replace(/\/$/, '') : `${prefix}${stem}`;
        // An index page is named by where it sits: the version root is
        // the overview, a draft's index is the draft (e.g. "core").
        const name =
          slug === slugRoot
            ? 'index'
            : stem === 'index'
              ? prefix.replace(/^\/|\/$/g, '').split('/').pop()
              : stem;
        entries.push({ stem: name, slug });
      }
    }
  };
  walk(dir, `${slugRoot}/`);
  // The index first (Start here), the rest in tree order.
  entries.sort((a, b) => Number(b.stem === 'index') - Number(a.stem === 'index'));
  return entries.map((e) => ({ label: label(e.stem), slug: e.slug }));
}

const versionItems = ({ id }) => {
  const items = tree(`src/content/docs/${id}`, id).map(({ label, slug }, i) => ({
    label: i === 0 ? 'Start here' : label,
    slug,
  }));
  const specs = tree(`src/content/docs/specs/${id}`, `specs/${id}`);
  if (specs.length) {
    items.push({
      label: 'Specifications',
      items: specs.map(({ label, slug }) => ({ label, slug })),
    });
  }
  const guides = tree(`src/content/docs/guides/${id}`, `guides/${id}`);
  if (guides.length) items.push({ label: 'Guides', items: guides });
  return items;
};

export default defineConfig({
  site: 'https://docs.stillpost.dev',
  // No shared pages: the root sends you to the current version, and the
  // old shared URLs too.
  redirects: {
    '/using': '/pamp/using',
    '/libraries': '/pamp/libraries',
    '/faq': '/pamp/faq',
    '/contribute': '/pamp/contribute',
    '/protocol': '/pamp/protocol',
    '/protocol/pamp': '/pamp/protocol/pamp',
    '/protocol/spt': '/pamp/protocol/spt',
    '/understand/architecture': '/pamp/understand/architecture',
    '/understand/properties': '/pamp/understand/properties',
    '/understand/threat-model': '/pamp/understand/threat-model',
    '/pamp/implement/relay': '/guides/pamp/relay',
    '/pamp/implement/client': '/guides/pamp/client',
    '/implement/relay': '/guides/pamp/relay',
    '/implement/client': '/guides/pamp/client',
  },
  integrations: [
    starlight({
      title: 'Stillpost Docs',
      description:
        'The Stillpost protocols, version by version: using them, and implementing relays and clients.',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/stillpost' },
      ],
      sidebar: VERSIONS.map((v) => ({ label: v.label, items: versionItems(v) })),
      // One sidebar config, filtered to the current version per page
      // (Starlight has no per-version sidebar of its own).
      components: {
        Sidebar: './src/components/Sidebar.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
      },
    }),
  ],
});
