<div class="desk">
  <ul id="desk-files" class="desk__files" aria-label="Files">
    <li id="file-report" class="desk__file" draggable="true">
      <span class="material-icons" aria-hidden="true">picture_as_pdf</span>
      <span class="desk__name">Report.pdf</span>
      <button class="desk__action" aria-label="Delete Report.pdf">Delete</button>
    </li>
    <li id="file-photo" class="desk__file" draggable="true">
      <span class="material-icons" aria-hidden="true">image</span>
      <span class="desk__name">Photo.jpg</span>
      <button class="desk__action" aria-label="Delete Photo.jpg">Delete</button>
    </li>
    <li id="file-song" class="desk__file" draggable="true">
      <span class="material-icons" aria-hidden="true">audio_file</span>
      <span class="desk__name">Song.mp3</span>
      <button class="desk__action" aria-label="Delete Song.mp3">Delete</button>
    </li>
    <li id="file-notes" class="desk__file" draggable="true">
      <span class="material-icons" aria-hidden="true">description</span>
      <span class="desk__name">Notes.txt</span>
      <button class="desk__action" aria-label="Delete Notes.txt">Delete</button>
    </li>
  </ul>

  <!-- Drop target and button: a click shows what is inside -->
  <button id="trash" class="trash" popovertarget="trash-content">
    <span class="material-icons" aria-hidden="true">delete</span>
    <span>Trash (<span id="trash-count">0</span>)</span>
  </button>
  <div id="trash-content" class="trash__content" popover>
    <ul id="trash-files" class="desk__files" aria-label="Files in the trash"></ul>
    <p class="trash__empty">The trash is empty.</p>
  </div>
</div>
<output id="trash-status"></output>
