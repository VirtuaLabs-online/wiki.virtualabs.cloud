// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import { themes as prismThemes } from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'VirtuaLabs Knowledgebase',
  tagline: 'Documentation for Prefabs & More',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://wiki.virtualabs.cloud',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  onBrokenLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          path: 'docs',
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/opengraph-image.png',
      navbar: {
        title: '',
        logo: {
          alt: 'VirtuaLabs',
          src: 'img/favicon.ico',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'VirtuaLabs Knowledgebase',
          },
          {
            href: 'https://github.com/VirtuaLabs-online/wiki.virtualabs.cloud',
            label: 'Contribute Knowledge',
            position: 'right',
          },
          {
            href: 'https://ko-fi.com/vesturo',
            label: 'Buy us a Coffee',
            position: 'right',
          }
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Contribute',
            items: [
              {
                label: 'GitHub Repository',
                href: 'https://github.com/VirtuaLabs-online/wiki.virtualabs.cloud',
              },
              {
                label: 'Contribute Guide',
                to: '/guides/contribute',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'Discord',
                href: 'https://discord.gg/UqrR4AVAPk',
              },
              {
                label: 'Status',
                href: 'https://status.virtualabs.cloud/status',
              },
              {
                label: 'Terms of Use',
                href: 'https://virtualabs.cloud/policies',
              },
            ],
          },
          {
            title: 'Support',
            items: [
              {
                label: 'Ko-fi',
                href: 'https://ko-fi.com/vesturo',
              },
              {
                label: 'Patreon',
                href: 'https://www.patreon.com/virtualabs',
              },
            ],
          },
        ],
        copyright: `Copyright © 2024 - ${new Date().getFullYear()} VirtuaLabs, Built with Docusaurus.`,
      },
      colorMode: {
        defaultMode: 'dark',
        disableSwitch: true,
        respectPrefersColorScheme: true,
      },
      prism: {
        theme: prismThemes.dracula,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
