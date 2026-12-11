import { TokenConfig } from '@blackbaud/skyux-branding-builder';

export const tokenConfig: TokenConfig = {
  projectName: 'skyux-design-tokens',
  tokenSets: [
    {
      name: 'base',
      path: 'base-blackbaud.json',
      selector: '.sky-theme-modern.sky-theme-brand-base',
      referenceTokens: [
        {
          name: 'base-light',
          selector: '.sky-theme-mode-light',
          path: 'color/base-light.json',
        },
        {
          name: 'base-dark',
          selector: '.sky-theme-mode-dark',
          path: 'color/base-dark.json',
        },
        {
          name: 'base-productive',
          path: 'layout/base-productive.json',
        },
        {
          name: 'base-productive-dark',
          selector: '.sky-theme-mode-dark',
          path: 'layout/base-productive-dark.json',
        },
      ],
      publicTokens: [
        {
          name: 'public-spacing',
          path: 'public/spacing.json',
          docsPath: '../docs/spacing.json',
        },
        {
          name: 'public-typography',
          path: 'public/typography.json',
          docsPath: '../docs/typography.json',
        },
        {
          name: 'public-elevation',
          path: 'public/elevation.json',
          docsPath: '../docs/elevation.json',
        },
        {
          name: 'public-colors',
          path: 'public/colors.json',
          docsPath: '../docs/colors.json',
        },
        {
          name: 'public-borders',
          path: 'public/borders.json',
          docsPath: '../docs/borders.json',
        },
        {
          name: 'public-motion',
          path: 'public/motion.json',
          docsPath: '../docs/motion.json',
        },
      ],
      publicStyles: [
        { name: 'spacing', path: '../classes/public/spacing.json' },
        { name: 'typography', path: '../classes/public/typography.json' },
        { name: 'elevation', path: '../classes/public/elevation.json' },
        { name: 'colors', path: '../classes/public/colors.json' },
        { name: 'borders', path: '../classes/public/borders.json' },
        { name: 'containers', path: '../classes/public/containers.json' },
      ],
    },
    {
      name: 'blackbaud',
      path: 'base-blackbaud.json',
      selector:
        '.sky-theme-modern.sky-theme-brand-base.sky-theme-brand-blackbaud',
      referenceTokens: [
        {
          name: 'bb-light',
          selector: '.sky-theme-mode-light',
          path: 'color/bb-light.json',
        },
        {
          name: 'bb-dark',
          selector: '.sky-theme-mode-dark',
          path: 'color/bb-dark.json',
        },
      ],
    },
    {
      name: 'blackbaud-expressive',
      path: 'base-blackbaud.json',
      selector:
        '.sky-theme-modern.sky-theme-brand-base.sky-theme-brand-blackbaud-expressive',
      referenceTokens: [
        {
          name: 'bb-expressive-light',
          selector: '.sky-theme-mode-light',
          path: 'color/bb-expressive-light.json',
        },
        {
          name: 'bb-expressive',
          path: 'layout/bb-expressive.json',
        },
      ],
    },
    {
      name: 'default',
      selector: ':root',
      publicTokens: [
        {
          name: 'public-spacing',
          path: 'public/default/spacing.json',
          docsPath: '../docs/spacing.json',
        },
        {
          name: 'public-typography',
          path: 'public/default/typography.json',
          docsPath: '../docs/typography.json',
        },
        {
          name: 'public-elevation',
          path: 'public/default/elevation.json',
          docsPath: '../docs/elevation.json',
        },
        {
          name: 'public-colors',
          path: 'public/default/colors.json',
          docsPath: '../docs/colors.json',
        },
        {
          name: 'public-borders',
          path: 'public/default/borders.json',
          docsPath: '../docs/borders.json',
        },
        {
          name: 'public-motion',
          path: 'public/default/motion.json',
          docsPath: '../docs/motion.json',
        },
      ],
      publicStyles: [
        { name: 'spacing', path: '../classes/public/spacing.json' },
        { name: 'typography', path: '../classes/public/typography.json' },
        { name: 'elevation', path: '../classes/public/elevation.json' },
        { name: 'colors', path: '../classes/public/colors.json' },
        { name: 'borders', path: '../classes/public/borders.json' },
        { name: 'containers', path: '../classes/public/containers.json' },
      ],
    },
  ],
};
