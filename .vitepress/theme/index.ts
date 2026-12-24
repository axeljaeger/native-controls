import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Baseline from './Baseline.vue'
import './custom.css'
import '../../styles/buttons-select.css'
import '../../styles/collapsible.css'
import '../../styles/checkbox.css'
import '../../styles/inputs.css'
import '../../styles/custom-controls.css'
import '../../styles/web-components.css'
import '../../styles/overlays.css'
import '../../styles/windows.css'
import '../../styles/canvas.css'
import '../../styles/installation.css'
import '../../styles/notifications.css'
import '../../styles/dark-light.css'
import '../../styles/focus.css'
import '../../styles/drag-drop.css'
import '../../styles/icons.css'
import '../../styles/layouts.css'
import '../../styles/progress.css'
import '../../styles/lists.css'
import '../../styles/showcase-item-wheel.css'
import '../../styles/showcase-squishy-buttons.css'

export default {
  ...DefaultTheme,
  enhanceApp({ app }) {
    // <Baseline id="web-features-id" /> shows browser support of a feature
    app.component('Baseline', Baseline)
  }
} satisfies Theme
