// #region inline-errors
export function inlineErrors(form) {
  // data-value-missing, data-type-mismatch, … hold our own texts.
  // For all other rules, use the message of the browser.
  function messageFor(field) {
    for (const rule in field.validity) {
      if (field.validity[rule] && field.dataset[rule]) return field.dataset[rule]
    }
    return field.validationMessage // Empty if the field is valid
  }

  function show(field, message) {
    const error = document.getElementById(field.getAttribute('aria-describedby'))
    if (!error) return
    error.textContent = message
    if (message) field.setAttribute('aria-invalid', 'true')
    else field.removeAttribute('aria-invalid')
  }

  // Submitting was blocked: fires once for every invalid field, does not bubble
  form.addEventListener('invalid', (event) => {
    event.preventDefault() // Do not show the bubble of the browser
    show(event.target, messageFor(event.target))
    // Without the bubble, the browser does not focus the first invalid field either
    const first = [...form.elements].find((field) => !field.validity.valid)
    if (event.target === first) first.focus()
  }, { capture: true })

  // Leaving a field after editing it
  form.addEventListener('change', ({ target }) => show(target, messageFor(target)))

  // Correcting a field: the error disappears as soon as the value is fine
  form.addEventListener('input', ({ target }) => {
    if (target.hasAttribute('aria-invalid')) show(target, messageFor(target))
  })

  form.addEventListener('reset', () => {
    for (const field of form.elements) show(field, '')
  })
}
// #endregion inline-errors
