// <zoom-control>: two buttons and a readout, combined into one control.
class ZoomControl extends HTMLElement {
  // The browser calls attributeChangedCallback() for these attributes
  static observedAttributes = ['value']

  #out
  #in
  #readout

  constructor() {
    super()
    this.attachShadow({ mode: 'open' }).innerHTML = `
      <style>
        :host { display: inline-flex; align-items: center; gap: .5rem; }
        button { width: 2rem; height: 2rem; font: inherit; }
        output { min-width: 3.5em; text-align: center; }
      </style>
      <slot></slot>
      <button part="button" aria-label="Zoom out">−</button>
      <output></output>
      <button part="button" aria-label="Zoom in">+</button>`

    const [zoomOut, zoomIn] = this.shadowRoot.querySelectorAll('button')
    this.#out = zoomOut
    this.#in = zoomIn
    this.#readout = this.shadowRoot.querySelector('output')
    zoomOut.addEventListener('click', () => this.#step(-25))
    zoomIn.addEventListener('click', () => this.#step(25))
  }

  // The control was added to the page
  connectedCallback() {
    this.#update()
  }

  attributeChangedCallback() {
    this.#update()
  }

  // Property, stored in the attribute of the same name
  get value() { return Number(this.getAttribute('value') ?? 100) }
  set value(percent) { this.setAttribute('value', percent) }

  #step(delta) {
    this.value = Math.max(50, Math.min(200, this.value + delta))
    // Tell the outside world, like a native control does
    this.dispatchEvent(new Event('change', { bubbles: true }))
  }

  #update() {
    this.#readout.value = `${this.value} %`
    this.#out.disabled = this.value <= 50
    this.#in.disabled = this.value >= 200
  }
}

customElements.define('zoom-control', ZoomControl)
