import { defineConfig } from 'vitepress'
import footnote from 'markdown-it-footnote'


// https://vitepress.dev/reference/site-config
export default defineConfig({
  base: '/native-controls/',
  title: "Native Controls",
  description: "Showcase of Native HTML Controls",
  appearance: 'force-auto', // oder 'force-dark', 'dark', false
  srcExclude: ['README.md', 'playground/**'],
  vue: {
    template: {
      compilerOptions: {
        // Native elements Vue does not know yet: render them as they are
        isCustomElement: (tag) => ['zoom-control', 'dial-gauge', 'rating-input', 'selectedcontent', 'install', 'menubar', 'menulist', 'menuitem', 'menuitemcheckbox', 'submenu'].includes(tag)
      }
    }
  },
  head: [
    // Icon font used by several examples, see guides/icons
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/icon?family=Material+Icons' }],
    // Makes the site installable, see guides/installation
    ['link', { rel: 'manifest', href: '/native-controls/manifest.webmanifest' }],
    ['meta', { name: 'theme-color', content: '#ffffff', media: '(prefers-color-scheme: light)' }],
    ['meta', { name: 'theme-color', content: '#1b1b1f', media: '(prefers-color-scheme: dark)' }],
    ['link', { rel: 'icon', href: '/native-controls/icon.svg', type: 'image/svg+xml' }]
  ],
  // VitePress preloads every dynamic import of a page. three.js should only be
  // downloaded where the solar system example can run, so drop its preload.
  transformHtml: (html) =>
    html.replace(/<link rel="modulepreload" href="[^"]*\/solar-system\.[^"]*\.js">/g, ''),
  vite: {
    build: {
      // The largest chunk is three.js (about 540 kB) for the solar system
      // example. It is loaded on demand, only on the canvas page and only in
      // browsers with HTML-in-Canvas, so it does not slow down other pages.
      chunkSizeWarningLimit: 600
    }
  },
  markdown: {
    config: (md) => {
      md.use(footnote)
    }
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
    ],

    sidebar: [
      {
        text: 'About',
        items: [
          { text: 'Introduction', link: '/introduction' },
          { text: 'Resources', link: '/resources' }
        ]
      },
      {
        text: 'Basic Controls',
        items: [
          { text: 'Buttons', link: '/components/buttons' },
          { text: 'Checkbox', link: '/components/checkbox' },
          { text: 'Switch', link: '/components/switch' },
          { text: 'Radio Group', link: '/components/radio' },
          { text: 'Dropdown & Combo Box', link: '/components/dropdown' },
          { text: 'Slider', link: '/components/slider' },
          { text: 'Progress & Meter', link: '/components/progress' },
          { text: 'Forms & Validation', link: '/components/forms' }
        ]
      },
      {
        text: 'Lists & Data',
        items: [
          { text: 'Lists', link: '/components/lists' },
          { text: 'Tables', link: '/components/tables' },
          { text: 'Tree View', link: '/components/tree-view' },
          { text: 'Property Grid', link: '/components/property-grid' }
        ]
      },
      {
        text: 'Containers & Windows',
        items: [
          { text: 'Tabs', link: '/components/tabs' },
          { text: 'Collapsible & Accordion', link: '/components/collapsible' },
          { text: 'Dialogs & Overlays', link: '/components/overlays' },
          { text: 'Windows & Panels', link: '/components/windows' }
        ]
      },
      {
        text: 'Custom Drawing & Controls',
        items: [
          { text: 'Custom Controls', link: '/components/custom-controls' },
          { text: 'Custom Form Controls', link: '/components/web-components' },
          { text: 'Canvas & Overlays', link: '/components/canvas' }
        ]
      },
      {
        text: 'Showcase',
        items: [
          { text: 'Item Wheel', link: '/showcase/item-wheel' },
          { text: 'Retro Toolbar', link: '/showcase/retro-toolbar' },
          { text: 'Squishy Buttons', link: '/showcase/squishy-buttons' },
          { text: 'Animation Inspector', link: '/showcase/inspector' },
          { text: 'Cube Toolbar', link: '/showcase/cube-toolbar' }
        ]
      },
      {
        text: 'Guides',
        items: [
          { text: 'Control States', link: '/guides/states' },
          { text: 'Dark / Light', link: '/guides/dark-light' },
          { text: 'Accent Color', link: '/guides/accent-color' },
          { text: 'Tab Focus', link: '/guides/focus' },
          { text: 'Drag & Drop', link: '/guides/drag-drop' },
          { text: 'Open & Save Files', link: '/guides/files' },
          { text: 'Context Menus & Menu Bars', link: '/guides/context-menus' },
          { text: 'Icons', link: '/guides/icons' },
          { text: 'Layouts', link: '/guides/layouts' },
          { text: 'Shortcuts & Commands', link: '/guides/shortcuts' },
          { text: 'Notifications', link: '/guides/notifications' },
          { text: 'Installation', link: '/guides/installation' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/axeljaeger/native-controls' }
    ]
  }
})
