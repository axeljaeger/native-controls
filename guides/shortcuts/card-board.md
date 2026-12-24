<div id="board" class="board" tabindex="-1">
  <div class="board__bar">
    <button class="command-button" popovertarget="board-menu">Edit</button>
    <div id="board-menu" class="board__menu" popover>
      <button commandfor="board" command="--undo" aria-keyshortcuts="Control+Z">
        <span>Undo</span> <kbd></kbd>
      </button>
      <button commandfor="board" command="--redo" aria-keyshortcuts="Control+Shift+Z Control+Y">
        <span>Redo</span> <kbd></kbd>
      </button>
      <hr>
      <button commandfor="board" command="--duplicate" aria-keyshortcuts="Control+D">
        <span>Duplicate</span> <kbd></kbd>
      </button>
      <button commandfor="board" command="--delete" aria-keyshortcuts="Delete Backspace">
        <span>Delete</span> <kbd></kbd>
      </button>
    </div>
    <button class="command-button" commandfor="board" command="--undo"
      aria-label="Undo" title="Undo" aria-keyshortcuts="Control+Z">
      <span class="material-icons" aria-hidden="true">undo</span>
    </button>
    <button class="command-button" commandfor="board" command="--redo"
      aria-label="Redo" title="Redo" aria-keyshortcuts="Control+Shift+Z Control+Y">
      <span class="material-icons" aria-hidden="true">redo</span>
    </button>
    <button class="command-button" commandfor="board" command="--delete"
      aria-label="Delete" title="Delete" aria-keyshortcuts="Delete Backspace">
      <span class="material-icons" aria-hidden="true">delete</span>
    </button>
  </div>

  <fieldset id="board-cards" class="board__cards">
    <legend>Cards</legend>
  </fieldset>

  <form id="board-form" class="board__form">
    <label for="board-name">New card</label>
    <input id="board-name" name="name" required autocomplete="off">
    <button class="command-button">Add</button>
  </form>
  <output id="board-status"></output>
</div>
