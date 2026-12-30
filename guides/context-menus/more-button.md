<ul id="file-list" class="action-list">
  <li>
    <span>Report.pdf</span>
    <button class="action-list__more" popovertarget="file-actions" aria-label="Actions for Report.pdf">⋮</button>
  </li>
  <li>
    <span>Photo.jpg</span>
    <button class="action-list__more" popovertarget="file-actions" aria-label="Actions for Photo.jpg">⋮</button>
  </li>
  <li>
    <span>Notes.txt</span>
    <button class="action-list__more" popovertarget="file-actions" aria-label="Actions for Notes.txt">⋮</button>
  </li>
</ul>

<!-- One menu for all rows -->
<div id="file-actions" class="menu-popup" popover focusgroup="menu" aria-label="File actions">
  <button autofocus popovertarget="file-actions" popovertargetaction="hide">Open</button>
  <button popovertarget="file-actions" popovertargetaction="hide">Duplicate</button>
  <hr>
  <button popovertarget="file-actions" popovertargetaction="hide">Delete</button>
</div>
<output id="file-status">Nothing chosen yet</output>
