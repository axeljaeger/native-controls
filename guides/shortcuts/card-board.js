import { connectShortcuts } from './shortcuts.js'
import { UndoHistory } from './undo-history.js'

// #region card-board
export function cardBoard(board, cards, form, status) {
  const history = new UndoHistory({ names: ['Plan', 'Design', 'Build'], selected: 0 })

  // Every command exists once, no matter how many buttons and shortcuts it has
  const commands = {
    '--undo': {
      enabled: () => history.undoLabel,
      run() {
        const label = history.undoLabel
        history.undo()
        return `Undone: ${label}`
      },
    },
    '--redo': {
      enabled: () => history.redoLabel,
      run() {
        const label = history.redoLabel
        history.redo()
        return `Redone: ${label}`
      },
    },
    '--duplicate': {
      enabled: () => history.state.names.length > 0,
      run() {
        const { names, selected } = history.state
        const name = names[selected]
        return change(`Duplicate ${name}`, names.toSpliced(selected + 1, 0, name), selected + 1)
      },
    },
    '--delete': {
      enabled: () => history.state.names.length > 0,
      run() {
        const { names, selected } = history.state
        const rest = names.toSpliced(selected, 1)
        return change(`Delete ${names[selected]}`, rest, Math.max(0, Math.min(selected, rest.length - 1)))
      },
    },
  }

  function change(label, names, selected) {
    history.change(label, { names, selected })
    return label
  }

  function render() {
    const hadFocus = cards.contains(document.activeElement)
    cards.querySelectorAll('label').forEach((card) => card.remove())
    history.state.names.forEach((name, index) => {
      const card = document.createElement('label')
      const radio = document.createElement('input')
      radio.type = 'radio'
      radio.name = 'card'
      radio.checked = index === history.state.selected
      // Selecting is not a change, so there is nothing to undo
      radio.onchange = () => { history.state = { ...history.state, selected: index } }
      card.append(radio, name)
      cards.append(card)
    })

    // All buttons of a command are enabled and disabled together
    for (const [command, { enabled }] of Object.entries(commands)) {
      for (const button of board.querySelectorAll(`[command="${command}"]`)) {
        button.disabled = !enabled()
      }
    }

    // Shortcuts need the focus inside of the board, so do not lose it
    if (hadFocus || document.activeElement.disabled) (cards.querySelector(':checked') ?? board).focus()
  }

  // Clicks in the menu and the toolbar end up here, and so do the shortcuts
  board.addEventListener('command', (event) => {
    event.source.closest('[popover]')?.hidePopover()
    status.value = commands[event.command].run()
    render()
  })

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const name = form.elements.name.value
    const { names } = history.state
    status.value = change(`Add ${name}`, [...names, name], names.length)
    form.reset()
    render()
  })

  connectShortcuts(board)
  render()
}
// #endregion card-board
