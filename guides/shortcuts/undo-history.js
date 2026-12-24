// #region undo-history
// Remembers the state before every change. States are never modified, only replaced.
export class UndoHistory {
  #past = []
  #future = []

  constructor(state) {
    this.state = state
  }

  get undoLabel() { return this.#past.at(-1)?.label }
  get redoLabel() { return this.#future.at(-1)?.label }

  change(label, state) {
    this.#past.push({ label, state: this.state })
    this.#future = [] // A new change ends the way forward
    this.state = state
  }

  undo() { this.#step(this.#past, this.#future) }
  redo() { this.#step(this.#future, this.#past) }

  #step(from, to) {
    const { label, state } = from.pop()
    to.push({ label, state: this.state })
    this.state = state
  }
}
// #endregion undo-history
