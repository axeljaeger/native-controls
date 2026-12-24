// <dial-gauge>: a round gauge that draws itself with SVG.
class DialGauge extends HTMLElement {
  static observedAttributes = ['value', 'max', 'high', 'label']

  #internals = this.attachInternals()

  constructor() {
    super()
    // pathLength="100" makes the length of the arc 100 units, so that
    // stroke-dasharray can use percentages
    this.attachShadow({ mode: 'open' }).innerHTML = `
      <style>
        :host { display: inline-block; width: 12rem; }
        svg { display: block; width: 100%; }
        path { fill: none; stroke: currentColor; stroke-width: 10; }
        .track { opacity: .15; }
        text { fill: currentColor; font-size: 20px; text-anchor: middle; }
      </style>
      <svg viewBox="0 0 120 70" aria-hidden="true">
        <path class="track" d="M10 62 A50 50 0 0 1 110 62" />
        <path part="arc" pathLength="100" d="M10 62 A50 50 0 0 1 110 62" />
        <text x="60" y="60"></text>
      </svg>`
    // Screen readers announce it like <meter>
    this.#internals.role = 'meter'
    this.#internals.ariaValueMin = '0'
  }

  connectedCallback() {
    this.#draw()
  }

  attributeChangedCallback() {
    this.#draw()
  }

  get value() { return Number(this.getAttribute('value')) }
  set value(v) { this.setAttribute('value', v) }

  #draw() {
    const max = Number(this.getAttribute('max') ?? 100)
    const high = Number(this.getAttribute('high') ?? Infinity)
    const percent = Math.max(0, Math.min(100, this.value / max * 100))

    this.shadowRoot.querySelector('[part="arc"]').style.strokeDasharray = `${percent} 100`
    this.shadowRoot.querySelector('text').textContent = this.value

    // Lets outside CSS react with :state(high)
    this.#internals.states[this.value >= high ? 'add' : 'delete']('high')
    this.#internals.ariaLabel = this.getAttribute('label')
    this.#internals.ariaValueMax = String(max)
    this.#internals.ariaValueNow = String(this.value)
  }
}

customElements.define('dial-gauge', DialGauge)
