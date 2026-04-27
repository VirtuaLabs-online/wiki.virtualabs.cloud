// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.

 @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
const sidebars = {
  // Main documentation sidebar - keeping the original name referenced in docusaurus.config.js
  tutorialSidebar: [
    // Welcome/Introduction
    'intro',
    
    // Products Section
    {
      type: 'category',
      label: 'VirtuaLabs Products Guides',
      collapsed: false,
      items: [
        {
          type: 'category',
          label: 'GSLink',
          items: [
            'gslink/intro',
            {
              type: 'category',
              label: 'User Guide',
              items: [
                'gslink/user/setup',
              ],
            },
            {
              type: 'category',
              label: 'Developer Guide',
              items: [
                'gslink/developer/gslink-example',
              ],
            },
          ],
        },
        {
          type: 'category',
          label: 'Fluxer Tools',
          items: [
            {
              type: 'category',
              label: 'FluxerDesk',
              items: [
                'Fluxer/FluxerDesk/intro',
                'Fluxer/FluxerDesk/quick-start',
                {
                  type: 'category',
                  label: 'Configuration',
                  items: [
                    'Fluxer/FluxerDesk/configuration/overview',
                    'Fluxer/FluxerDesk/configuration/panel',
                    'Fluxer/FluxerDesk/configuration/ticket-types',
                    'Fluxer/FluxerDesk/configuration/env-file',
                    'Fluxer/FluxerDesk/configuration/archiving',
                  ],
                },
                {
                  type: 'category',
                  label: 'Usage',
                  items: [
                    'Fluxer/FluxerDesk/usage/opening-a-ticket',
                    'Fluxer/FluxerDesk/usage/closing-a-ticket',
                    'Fluxer/FluxerDesk/usage/posting-the-panel',
                    'Fluxer/FluxerDesk/usage/ticket-controls',
                    'Fluxer/FluxerDesk/usage/transcripts',
                  ],
                },
                {
                  type: 'category',
                  label: 'Reference',
                  items: [
                    'Fluxer/FluxerDesk/reference/commands',
                    'Fluxer/FluxerDesk/reference/permissions',
                    'Fluxer/FluxerDesk/reference/constants',
                    'Fluxer/FluxerDesk/reference/file-structure',
                  ],
                },
                'Fluxer/FluxerDesk/troubleshooting',
              ],
            },
          ],
        },
      ],
    },
    
    // Guides Section
    {
      type: 'category',
      label: 'Unity / VRChat Guides',
      collapsed: false,
      items: [
        'guide-hub',
        {
          type: 'category',
          label: 'VRChat',
          items: [
            {
              type: 'category',
              label: 'Project Management',
              items: [
                {
                  type: 'category',
                  label: 'ALCOM',
                  items: [
                    'guides/VRChat/alcom/index',
                    'guides/VRChat/alcom/installation-and-setup',
                    'guides/VRChat/alcom/templates-and-starters',
                    'guides/VRChat/alcom/package-management',
                    'guides/VRChat/alcom/maintenance-and-recovery',
                  ],
                },
                {
                  type: 'category',
                  label: 'Version Control',
                  items: [
                    'guides/VRChat/vrchat-version-control-guide',
                    'guides/VRChat/vrchat-version-control-guide/best-practices',
                    'guides/VRChat/vrchat-version-control-guide/plasticscm',
                    'guides/VRChat/vrchat-version-control-guide/github',
                  ],
                },
              ],
            },
            {
              type: 'category',
              label: 'Light Volumes',
              items: [
                'guides/VRChat/light-volumes-guide',
                {
                  type: 'category',
                  label: 'Worlds',
                  items: [
                    'guides/Bakery/light-probes-vs-light-volumes',
                  ],
                },
                {
                  type: 'category',
                  label: 'Avatars',
                  items: [
                    'guides/VRChat/avatars/light-volumes',
                    'guides/VRChat/avatars/light-volumes-updating-shaders',
                    'guides/VRChat/avatars/light-volumes-compatible-shaders',
                  ],
                },
              ],
            },
          ],
        },
        {
          type: 'category',
          label: 'Bakery GPU Lightmapper',
          items: [
            {
              type: 'doc',
              id: 'guides/Bakery/index',
            },
            'guides/Bakery/decision-guide',
            {
              type: 'category',
              label: 'Core Setup',
              items: [
                'guides/Bakery/render-modes',
                'guides/Bakery/directional-modes',
                'guides/Bakery/texel-density',
                'guides/Bakery/lightmap-groups',
                'guides/Bakery/light-probes-vs-light-volumes',
              ],
            },
            {
              type: 'category',
              label: 'Optimization',
              items: [
                'guides/Bakery/vram-and-performance',
                'guides/Bakery/best-practices',
              ],
            },
            {
              type: 'category',
              label: 'Example Settings',
              items: [
                'guides/Bakery/presets/index',
                'guides/Bakery/presets/realistic-night',
                'guides/Bakery/presets/cyberpunk-neon',
                'guides/Bakery/presets/daylight-exterior',
                'guides/Bakery/presets/interior-practical-lighting',
              ],
            },
          ],
        },
        'guides/contribute',
      ],
    },
  ],
};

export default sidebars;
