import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  site: 'https://avery320.github.io',
  base: '/Avery-cv',
  redirects: {
    '/projects/robosim': '/Avery-cv/projects/torquetum/',
    '/en/projects/robosim': '/Avery-cv/en/projects/torquetum/',
    '/robotics/robosim': '/Avery-cv/robotics/torquetum/',
    '/en/robotics/robosim': '/Avery-cv/en/robotics/torquetum/',
    '/projects/gh-ros2': '/Avery-cv/projects/semaphore/',
    '/en/projects/gh-ros2': '/Avery-cv/en/projects/semaphore/',
    '/robotics/gh-ros2': '/Avery-cv/robotics/semaphore/',
    '/en/robotics/gh-ros2': '/Avery-cv/en/robotics/semaphore/',
  },
  i18n: {
    defaultLocale: 'zh-TW',
    locales: ['zh-TW', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [mdx(), tailwind()]
});
