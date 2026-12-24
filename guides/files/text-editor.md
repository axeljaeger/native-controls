<form id="text-editor" class="text-editor">
  <div class="text-editor__toolbar" role="toolbar" aria-label="File">
    <button type="button" name="new">New</button>
    <button type="button" name="open">Open…</button>
    <button type="button" name="save">Save</button>
    <button type="button" name="save-as">Save as…</button>
    <output name="title">Untitled.txt</output>
  </div>
  <textarea name="text" rows="8" aria-label="Text" placeholder="Write something, or open a text file"></textarea>
  <output name="status" class="text-editor__status">Ready</output>

  <!-- Only used in browsers without showOpenFilePicker() -->
  <input type="file" name="fallback" accept=".txt,.md,.ncnote" hidden>
</form>
