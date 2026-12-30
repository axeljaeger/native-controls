<div class="cube-toolbar" role="toolbar" focusgroup="toolbar" aria-label="Text formatting">
  <button type="button" class="cube" data-icon="undo" aria-label="Undo" title="Undo"></button>
  <button type="button" class="cube" data-icon="redo" aria-label="Redo" title="Redo" disabled></button>
  <button type="button" class="cube" data-icon="content_paste" aria-label="Paste" title="Paste"></button>
  <hr>
  <input type="checkbox" class="cube" data-icon="format_bold" name="cube-bold" aria-label="Bold" title="Bold" checked>
  <input type="checkbox" class="cube" data-icon="format_italic" name="cube-italic" aria-label="Italic" title="Italic">
  <input type="checkbox" class="cube" data-icon="format_underlined" name="cube-underline" aria-label="Underline" title="Underline">
  <hr>
  <div class="cube-axle" role="radiogroup" aria-label="Alignment">
    <input type="radio" class="cube" data-icon="format_align_left" name="cube-align" aria-label="Align left" title="Align left" checked>
    <input type="radio" class="cube" data-icon="format_align_center" name="cube-align" aria-label="Center" title="Center">
    <input type="radio" class="cube" data-icon="format_align_right" name="cube-align" aria-label="Align right" title="Align right">
  </div>
</div>
<label class="cube-light">
  Light from below
  <input type="range" min="-75" max="75" value="40" aria-label="Light angle"
    oninput="this.parentElement.previousElementSibling.style.setProperty('--cube-light', this.value + 'deg')">
  from above
</label>
