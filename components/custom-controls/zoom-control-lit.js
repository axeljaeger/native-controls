import { LitElement, css, html } from 'lit'

class ZoomControl extends LitElement {
  static properties = {
    value: { type: Number, reflect: true }
  }

  static styles = css`
    :host { display: inline-flex; align-items: center; gap: .5rem; }
    button { width: 2rem; height: 2rem; font: inherit; }
    output { min-width: 3.5em; text-align: center; }
  `

  constructor() {
    super()
    this.value = 100
  }

  // Runs again whenever a property changes
  render() {
    return html`
      <slot></slot>
      <button part="button" aria-label="Zoom out"
              ?disabled=${this.value <= 50} @click=${() => this.#step(-25)}>−</button>
      <output>${this.value} %</output>
      <button part="button" aria-label="Zoom in"
              ?disabled=${this.value >= 200} @click=${() => this.#step(25)}>+</button>`
  }

  #step(delta) {
    this.value = Math.max(50, Math.min(200, this.value + delta))
    this.dispatchEvent(new Event('change', { bubbles: true }))
  }
}

customElements.define('zoom-control', ZoomControl)
