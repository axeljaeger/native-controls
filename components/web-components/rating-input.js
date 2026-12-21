// <rating-input>: a star rating that behaves like a native form field.
// It submits its value with the form, takes part in validation and reset,
// can be labelled with <label> and disabled by a <fieldset>.
class RatingInput extends HTMLElement {
  // Opt in to form participation (form, name, validity, labels, …)
  static formAssociated = true
  static observedAttributes = ['value', 'max', 'required']

  #internals = this.attachInternals()
  #value = 0
  #disabled = false

  constructor() {
    super()
    this.attachShadow({ mode: 'open' }).innerHTML = `
      <style>
        :host { display: inline-flex; gap: .1em; font-size: 1.5em; cursor: pointer; user-select: none; }
        :host(:state(disabled)) { cursor: not-allowed; opacity: .5; }
        span { line-height: 1; }
      </style>
      <div part="stars"></div>`
    this.shadowRoot.addEventListener('click', e => {
      const star = e.target.closest('[data-value]')
      if (star && !this.#disabled) this.#setValue(Number(star.dataset.value), true)
    })
    this.addEventListener('keydown', e => this.#onKey(e))
    // Screen readers announce it like a slider
    this.#internals.role = 'slider'
    this.#internals.ariaValueMin = '0'
  }

  connectedCallback() {
    if (!this.hasAttribute('tabindex')) this.tabIndex = 0
    this.#value = this.#defaultValue
    this.#render()
  }

  attributeChangedCallback() {
    this.#render()
  }

  // Public API, like a native input
  get value() { return String(this.#value) }
  set value(v) { this.#setValue(Number(v), false) }
  get max() { return Number(this.getAttribute('max')) || 5 }
  get name() { return this.getAttribute('name') }
  get form() { return this.#internals.form }
  get validity() { return this.#internals.validity }
  get validationMessage() { return this.#internals.validationMessage }
  checkValidity() { return this.#internals.checkValidity() }
  reportValidity() { return this.#internals.reportValidity() }

  // Called by the form
  formResetCallback() { this.#setValue(this.#defaultValue, false) }
  formStateRestoreCallback(state) { this.#setValue(Number(state), false) }
  formDisabledCallback(disabled) {
    this.#disabled = disabled
    this.#render()
  }

  get #defaultValue() { return Number(this.getAttribute('value')) || 0 }

  #setValue(value, byUser) {
    this.#value = Math.max(0, Math.min(this.max, value))
    this.#render()
    if (byUser) {
      this.dispatchEvent(new Event('input', { bubbles: true }))
      this.dispatchEvent(new Event('change', { bubbles: true }))
    }
  }

  #onKey(e) {
    if (this.#disabled) return
    const keys = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }
    if (e.key in keys) this.#setValue(this.#value + keys[e.key], true)
    else if (e.key === 'Home') this.#setValue(0, true)
    else if (e.key === 'End') this.#setValue(this.max, true)
    else return
    e.preventDefault()
  }

  #render() {
    const stars = this.shadowRoot.querySelector('[part="stars"]')
    stars.innerHTML = ''
    for (let i = 1; i <= this.max; i++) {
      const star = document.createElement('span')
      star.dataset.value = i
      star.part = i <= this.#value ? 'star filled' : 'star'
      star.textContent = '★'
      stars.append(star)
    }

    // Value and validity as the form sees them
    this.#internals.setFormValue(this.#value ? String(this.#value) : null, String(this.#value))
    if (this.hasAttribute('required') && this.#value === 0) {
      this.#internals.setValidity({ valueMissing: true }, 'Please choose a rating.')
    } else {
      this.#internals.setValidity({})
    }

    // Accessibility and custom states for CSS (:state(empty), :state(disabled))
    this.#internals.ariaValueMax = String(this.max)
    this.#internals.ariaValueNow = String(this.#value)
    this.#internals.ariaValueText = `${this.#value} of ${this.max} stars`
    this.#internals.ariaDisabled = String(this.#disabled)
    this.#internals.states[this.#value ? 'delete' : 'add']('empty')
    this.#internals.states[this.#disabled ? 'add' : 'delete']('disabled')
  }
}

customElements.define('rating-input', RatingInput)
