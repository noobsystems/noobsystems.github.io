import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: 'NoobSystems Wiki',
  description: 'Official documentation for NoobSystems FiveM scripts and frameworks',
  cleanUrls: true,
  lastUpdated: true,

  themeConfig: {
    siteTitle: 'NoobSystems Wiki',

    search: {
      provider: 'local'
    },

    outline: {
      level: [2, 3],
      label: 'On this page'
    },

    nav: [
      { text: 'Overview', link: '/', activeMatch: '^/$' },
      { text: 'Evidences', link: '/evidences/', activeMatch: '^/evidences/' },
      { text: 'Missions', link: '/missions/', activeMatch: '^/missions/' }
    ],

    sidebar: [
      {
        text: 'General',
        items: [
          { text: 'Overview', link: '/' }
        ]
      },
      {
        text: 'Evidences',
        collapsed: false,
        items: [
          { text: 'Introduction & Installation', link: '/evidences/' },
          {
            text: 'Evidence Types',
            collapsed: false,
            items: [
              { text: 'Fingerprints', link: '/evidences/fingerprints' },
              { text: 'DNA (Blood & Saliva)', link: '/evidences/dna' }
            ]
          },
          {
            text: 'Investigation Tools',
            collapsed: false,
            items: [
              { text: 'Evidence Laptops', link: '/evidences/evidence-laptops' },
              { text: 'Evidence Boxes', link: '/evidences/evidence-boxes' }
            ]
          }
        ]
      },
      {
        text: 'Missions Framework',
        collapsed: false,
        items: [
          { text: 'Introduction & Installation', link: '/missions/' },
          { text: 'Getting Started', link: '/missions/getting-started' },
          {
            text: 'Core Concepts',
            collapsed: false,
            items: [
              { text: 'Mission', link: '/missions/mission' },
              { text: 'Task', link: '/missions/task' },
              { text: 'Session', link: '/missions/session' },
              { text: 'Equipment', link: '/missions/equipment' },
              { text: 'Reward', link: '/missions/reward' }
            ]
          }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/noobsystems' },
      { icon: 'discord', link: 'https://discord.gg/nyeWDqTFrB' }
    ],

    footer: {
      message: 'Open-source FiveM resources by NoobSystems.',
      copyright: 'Copyright © 2025–2026 NoobSystems'
    }
  }
})
