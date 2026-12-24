<form class="retro-window" onsubmit="return false">
  <div class="retro-title">Untitled – Word Processor</div>
  <div class="retro-toolbar" role="toolbar" focusgroup="toolbar" aria-label="Standard">
    <button type="reset" class="retro-button retro-icon" style="--icon: 0" aria-label="New" title="New"></button>
    <button type="button" class="retro-button retro-icon" style="--icon: 1" aria-label="Open" title="Open"></button>
    <button type="button" class="retro-button retro-icon" style="--icon: 2" aria-label="Save" title="Save"></button>
    <button type="button" class="retro-button retro-icon" style="--icon: 3" aria-label="Print" title="Print"></button>
    <hr>
    <button type="button" class="retro-button retro-icon" style="--icon: 4" aria-label="Cut" title="Cut"></button>
    <button type="button" class="retro-button retro-icon" style="--icon: 5" aria-label="Copy" title="Copy"></button>
    <button type="button" class="retro-button retro-icon" style="--icon: 6" aria-label="Paste" title="Paste" disabled></button>
    <hr>
    <button type="button" class="retro-button retro-icon" style="--icon: 7" aria-label="Undo" title="Undo"></button>
    <button type="button" class="retro-button retro-icon" style="--icon: 8" aria-label="Redo" title="Redo" disabled></button>
    <hr>
    <select class="retro-select" name="zoom" aria-label="Zoom" title="Zoom">
      <option value="75">75%</option>
      <option value="100" selected>100%</option>
      <option value="150">150%</option>
    </select>
  </div>
  <div class="retro-toolbar" role="toolbar" focusgroup="toolbar" aria-label="Formatting">
    <select class="retro-select retro-select--wide" name="font" aria-label="Font" title="Font">
      <option value="serif" selected>Times New Roman</option>
      <option value="sans">Arial</option>
      <option value="mono">Courier New</option>
      <option value="comic">Comic Sans MS</option>
    </select>
    <select class="retro-select" name="size" aria-label="Font size" title="Font size">
      <option>10</option>
      <option selected>12</option>
      <option>18</option>
      <option>24</option>
    </select>
    <hr>
    <input type="checkbox" class="retro-button retro-letter" name="bold" data-letter="B" aria-label="Bold" title="Bold">
    <input type="checkbox" class="retro-button retro-letter" name="italic" data-letter="I" aria-label="Italic" title="Italic">
    <input type="checkbox" class="retro-button retro-letter" name="underline" data-letter="U" aria-label="Underline" title="Underline">
    <hr>
    <input type="radio" class="retro-button retro-icon" style="--icon: 9" name="align" value="left" aria-label="Align left" title="Align left" checked>
    <input type="radio" class="retro-button retro-icon" style="--icon: 10" name="align" value="center" aria-label="Center" title="Center">
    <input type="radio" class="retro-button retro-icon" style="--icon: 11" name="align" value="right" aria-label="Align right" title="Align right">
    <input type="radio" class="retro-button retro-icon" style="--icon: 12" name="align" value="justify" aria-label="Justify" title="Justify">
  </div>
  <div class="retro-desk">
    <textarea class="retro-page" aria-label="Document">Dear reader,
this page is a plain text area. Select a font, press Bold or center the text: the toolbar formats it without a single line of JavaScript.</textarea>
  </div>
</form>
