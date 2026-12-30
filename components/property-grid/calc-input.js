// #region calculate
const MILLIMETERS = { mm: 1, cm: 10, m: 1000, in: 25.4, ft: 304.8 }

// Calculates a formula such as "2 * (10mm + 1in)" without eval().
// Numbers without a unit are lengths in the given unit, and so is the result.
export function calculate(formula, unit) {
  // Numbers (with decimal point or comma), words, and single characters
  const tokens = formula.match(/\d+(?:[.,]\d+)?|[.,]\d+|[a-z]+|\S/gi) ?? []
  const take = (...wanted) => wanted.includes(tokens[0]) && tokens.shift()

  // Every value knows its power of length: 0 is a plain number, 1 a length, 2 an area
  const toLength = ({ value, power }) =>
    power === 0 ? { value: value * MILLIMETERS[unit], power: 1 } : { value, power }

  // The rules call each other from weak to strong: + and -, then * and /, then the rest
  function sum() {
    let left = product()
    for (let operator; (operator = take('+', '-'));) {
      let right = product()
      if (left.power !== right.power) [left, right] = [toLength(left), toLength(right)]
      if (left.power !== right.power) throw new Error('Only lengths can be added to lengths.')
      left = { value: left.value + (operator === '+' ? 1 : -1) * right.value, power: left.power }
    }
    return left
  }

  function product() {
    let left = factor()
    for (let operator; (operator = take('*', '/'));) {
      const right = factor()
      if (operator === '/' && right.value === 0) throw new Error('Cannot divide by zero.')
      left = operator === '*'
        ? { value: left.value * right.value, power: left.power + right.power }
        : { value: left.value / right.value, power: left.power - right.power }
    }
    return left
  }

  function factor() {
    if (take('+')) return factor()
    if (take('-')) {
      const { value, power } = factor()
      return { value: -value, power }
    }
    let result
    if (take('(')) {
      result = sum()
      if (!take(')')) throw new Error('A closing parenthesis is missing.')
    } else {
      const token = tokens.shift()
      if (!token) throw new Error('The formula is not complete.')
      if (!/\d/.test(token)) throw new Error(`“${token}” is not expected here.`)
      result = { value: Number(token.replace(',', '.')), power: 0 }
    }
    // A unit after a number or a closing parenthesis
    if (/^[a-z]/i.test(tokens[0] ?? '')) {
      const name = tokens.shift()
      if (!Object.hasOwn(MILLIMETERS, name)) {
        throw new Error(`“${name}” is not a unit. Use ${Object.keys(MILLIMETERS).join(', ')}.`)
      }
      result = { value: result.value * MILLIMETERS[name], power: result.power + 1 }
    }
    return result
  }

  const result = toLength(sum())
  if (tokens.length) throw new Error(`“${tokens[0]}” is not expected here.`)
  if (result.power !== 1) throw new Error('The result is not a length.')
  return result.value / MILLIMETERS[unit]
}
// #endregion calculate

// #region calc-input
// Shows the formula while the field has the focus, and the result otherwise
export function calcInput(input) {
  const { unit, min } = input.dataset
  let formula, result

  function read() {
    formula = result = input.value // Empty or broken formulas stay as they are
    let error = ''
    try {
      if (formula.trim()) {
        const value = Number(calculate(formula, unit).toFixed(3))
        if (value < Number(min ?? -Infinity)) throw new Error(`The smallest value is ${min} ${unit}.`)
        result = `${value} ${unit}`
      }
    } catch ({ message }) {
      error = message
    }
    input.setCustomValidity(error)
  }

  function showResult() {
    input.value = result
    input.title = result === formula ? '' : formula
  }

  input.addEventListener('input', read)
  input.addEventListener('blur', showResult)
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') showResult()
  })
  input.addEventListener('focus', () => {
    if (input.value !== result) read() // Another script has set a new value
    if (input.value === formula) return
    input.value = formula
    input.select() // Setting the value has cleared the selection that Tab makes
  })

  // The form always gets the result, even if it is submitted while editing
  input.form.addEventListener('formdata', ({ formData }) => {
    if (formData.has(input.name)) formData.set(input.name, result)
  })
  // The event fires before the fields are reset
  input.form.addEventListener('reset', () => setTimeout(() => {
    read()
    showResult()
  }))

  read()
  showResult()
}
// #endregion calc-input
