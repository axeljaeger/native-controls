<div class="cube-toolbar" role="toolbar" focusgroup="toolbar" aria-label="Text formatting">
  <button type="button" class="cube" aria-label="Undo" title="Undo">
    <span class="cube-body material-icons" aria-hidden="true"><span>undo</span><span>undo</span><span>undo</span><span>undo</span></span>
  </button>
  <button type="button" class="cube" aria-label="Redo" title="Redo" disabled>
    <span class="cube-body material-icons" aria-hidden="true"><span>redo</span><span>redo</span><span>redo</span><span>redo</span></span>
  </button>
  <button type="button" class="cube" aria-label="Paste" title="Paste">
    <span class="cube-body material-icons" aria-hidden="true"><span>content_paste</span><span>content_paste</span><span>content_paste</span><span>content_paste</span></span>
  </button>
  <hr>
  <div class="cube">
    <input type="checkbox" name="cube-bold" aria-label="Bold" title="Bold" checked>
    <span class="cube-body material-icons" aria-hidden="true"><span>format_bold</span><span>format_bold</span><span>format_bold</span><span>format_bold</span></span>
  </div>
  <div class="cube">
    <input type="checkbox" name="cube-italic" aria-label="Italic" title="Italic">
    <span class="cube-body material-icons" aria-hidden="true"><span>format_italic</span><span>format_italic</span><span>format_italic</span><span>format_italic</span></span>
  </div>
  <div class="cube">
    <input type="checkbox" name="cube-underline" aria-label="Underline" title="Underline">
    <span class="cube-body material-icons" aria-hidden="true"><span>format_underlined</span><span>format_underlined</span><span>format_underlined</span><span>format_underlined</span></span>
  </div>
  <hr>
  <div class="cube">
    <input type="radio" name="cube-align" aria-label="Align left" title="Align left" checked>
    <span class="cube-body material-icons" aria-hidden="true"><span>format_align_left</span><span>format_align_left</span><span>format_align_left</span><span>format_align_left</span></span>
  </div>
  <div class="cube">
    <input type="radio" name="cube-align" aria-label="Center" title="Center">
    <span class="cube-body material-icons" aria-hidden="true"><span>format_align_center</span><span>format_align_center</span><span>format_align_center</span><span>format_align_center</span></span>
  </div>
  <div class="cube">
    <input type="radio" name="cube-align" aria-label="Align right" title="Align right">
    <span class="cube-body material-icons" aria-hidden="true"><span>format_align_right</span><span>format_align_right</span><span>format_align_right</span><span>format_align_right</span></span>
  </div>
</div>
<label class="cube-light">
  Light from below
  <input type="range" min="-75" max="75" value="40" aria-label="Light angle"
    oninput="this.parentElement.previousElementSibling.style.setProperty('--cube-light', this.value + 'deg')">
  from above
</label>
