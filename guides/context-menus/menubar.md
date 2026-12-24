<div id="app-menubar" class="menubar" focusgroup="menubar" aria-label="Application">
  <button popovertarget="bar-file">File</button>
  <div id="bar-file" class="menu-popup" popover focusgroup="menu" aria-label="File">
    <button autofocus popovertarget="bar-file" popovertargetaction="hide">New</button>
    <button popovertarget="bar-file" popovertargetaction="hide">Open…</button>
    <button class="menu-popup__parent" popovertarget="bar-recent" popovertargetaction="show">Open recent</button>
    <div id="bar-recent" class="menu-popup menu-popup--sub" popover focusgroup="menu" aria-label="Open recent">
      <button autofocus popovertarget="bar-file" popovertargetaction="hide">Report.pdf</button>
      <button popovertarget="bar-file" popovertargetaction="hide">Notes.txt</button>
    </div>
    <hr>
    <button popovertarget="bar-file" popovertargetaction="hide">Save</button>
  </div>
  <button popovertarget="bar-edit">Edit</button>
  <div id="bar-edit" class="menu-popup" popover focusgroup="menu" aria-label="Edit">
    <button autofocus popovertarget="bar-edit" popovertargetaction="hide">Undo</button>
    <button popovertarget="bar-edit" popovertargetaction="hide">Redo</button>
  </div>
  <button popovertarget="bar-view">View</button>
  <div id="bar-view" class="menu-popup" popover focusgroup="menu" aria-label="View">
    <button autofocus popovertarget="bar-view" popovertargetaction="hide">Zoom in</button>
    <button popovertarget="bar-view" popovertargetaction="hide">Zoom out</button>
  </div>
</div>
