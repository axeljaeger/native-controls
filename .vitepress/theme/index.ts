import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Baseline from './Baseline.vue'
import HomeSlideshow from './HomeSlideshow.vue'
import './custom.css'
import '../../styles/buttons.css'
import '../../styles/radio.css'
import '../../styles/tabs.css'
import '../../styles/collapsible.css'
import '../../styles/checkbox.css'
import '../../styles/switch.css'
import '../../styles/dropdown.css'
import '../../styles/custom-controls.css'
import '../../styles/web-components.css'
import '../../styles/forms.css'
import '../../styles/overlays.css'
import '../../styles/windows.css'
import '../../styles/canvas.css'
import '../../styles/installation.css'
import '../../styles/notifications.css'
import '../../styles/dark-light.css'
import '../../styles/accent-color.css'
import '../../styles/focus.css'
import '../../styles/drag-drop.css'
import '../../styles/files.css'
import '../../styles/context-menus.css'
import '../../styles/icons.css'
import '../../styles/layouts.css'
import '../../styles/shortcuts.css'
import '../../styles/progress.css'
import '../../styles/slider.css'
import '../../styles/lists.css'
import '../../styles/states.css'
import '../../styles/tables.css'
import '../../styles/tree-view.css'
import '../../styles/property-grid.css'
import '../../styles/showcase-item-wheel.css'
import '../../styles/showcase-retro-toolbar.css'
import '../../styles/showcase-squishy-buttons.css'
import '../../styles/showcase-inspector.css'
import '../../styles/showcase-cube-toolbar.css'

export default {
  ...DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
    'home-hero-image': () => h(HomeSlideshow)
  }),
  enhanceApp({ app }) {
    // <Baseline id="web-features-id" /> shows browser support of a feature
    app.component('Baseline', Baseline)
  }
} satisfies Theme
