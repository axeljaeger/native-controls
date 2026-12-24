<button class="fancy-button" popovertarget="document-menu">Document</button>

<div id="document-menu" class="menu-popup" popover focusgroup="menu" aria-label="Document">
  <button autofocus popovertarget="document-menu" popovertargetaction="hide">Print</button>
  <button class="menu-popup__parent" popovertarget="export-menu" popovertargetaction="show">Export as</button>
  <div id="export-menu" class="menu-popup menu-popup--sub" popover focusgroup="menu" aria-label="Export as">
    <button autofocus popovertarget="document-menu" popovertargetaction="hide">PDF</button>
    <button popovertarget="document-menu" popovertargetaction="hide">Web page</button>
    <button class="menu-popup__parent" popovertarget="image-menu" popovertargetaction="show">Image</button>
    <div id="image-menu" class="menu-popup menu-popup--sub" popover focusgroup="menu" aria-label="Image">
      <button autofocus popovertarget="document-menu" popovertargetaction="hide">PNG</button>
      <button popovertarget="document-menu" popovertargetaction="hide">JPEG</button>
    </div>
  </div>
  <hr>
  <button popovertarget="document-menu" popovertargetaction="hide">Close</button>
</div>
