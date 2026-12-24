<div id="file-list" class="file-list">
  <div class="file-list__row">
    <span>Report.pdf</span>
    <button class="file-list__more" popovertarget="file-actions" aria-label="Actions for Report.pdf">⋮</button>
  </div>
  <div class="file-list__row">
    <span>Photo.jpg</span>
    <button class="file-list__more" popovertarget="file-actions" aria-label="Actions for Photo.jpg">⋮</button>
  </div>
  <div class="file-list__row">
    <span>Notes.txt</span>
    <button class="file-list__more" popovertarget="file-actions" aria-label="Actions for Notes.txt">⋮</button>
  </div>
</div>

<!-- One menu for all rows -->
<div id="file-actions" class="menu-popup" popover focusgroup="menu" aria-label="File actions">
  <button autofocus popovertarget="file-actions" popovertargetaction="hide">Open</button>
  <button popovertarget="file-actions" popovertargetaction="hide">Duplicate</button>
  <hr>
  <button popovertarget="file-actions" popovertargetaction="hide">Delete</button>
</div>
<output id="file-status">Nothing chosen yet</output>
