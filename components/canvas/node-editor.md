<canvas id="nodes-canvas" class="nodes" content="drawable">
  <div drawable class="node" data-x="24" data-y="32">
    <span class="node__title">Camera</span>
    <button class="toolbar-button" popovertarget="node-menu-1" aria-haspopup="menu" interestfor="node-hint" aria-label="Node actions">
      <span class="material-icons" aria-hidden="true">more_vert</span>
    </button>
  </div>
  <div drawable class="node" data-x="260" data-y="150">
    <span class="node__title">Blur</span>
    <button class="toolbar-button" popovertarget="node-menu-2" aria-haspopup="menu" interestfor="node-hint" aria-label="Node actions">
      <span class="material-icons" aria-hidden="true">more_vert</span>
    </button>
  </div>
</canvas>

<div id="node-hint" class="tooltip" popover="hint">Node actions</div>

<ul id="node-menu-1" class="node-menu menu-start" role="menu" popover>
  <li role="none"><button type="button" role="menuitem" commandfor="node-rename" command="show-modal">Rename…</button></li>
  <li role="none"><button type="button" role="menuitem" popovertarget="node-menu-1" popovertargetaction="hide" data-reset>Reset position</button></li>
</ul>
<ul id="node-menu-2" class="node-menu menu-start" role="menu" popover>
  <li role="none"><button type="button" role="menuitem" commandfor="node-rename" command="show-modal">Rename…</button></li>
  <li role="none"><button type="button" role="menuitem" popovertarget="node-menu-2" popovertargetaction="hide" data-reset>Reset position</button></li>
</ul>

<dialog id="node-rename" class="dialog" closedby="any">
  <form method="dialog">
    <label>
      Name
      <input name="name" required autofocus>
    </label>
    <div class="dialog__buttons">
      <button value="ok" class="fancy-button">Rename</button>
      <button value="cancel" class="fancy-button secondary" formnovalidate>Cancel</button>
    </div>
  </form>
</dialog>
