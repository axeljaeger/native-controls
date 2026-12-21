<button class="fancy-button" commandfor="rename-dialog" command="show-modal">Rename…</button>

<dialog id="rename-dialog" class="dialog"
        onclose="if (this.returnValue === 'ok') {
                   const data = new FormData(this.querySelector('form'));
                   document.getElementById('rename-result').value = JSON.stringify(Object.fromEntries(data));
                 }
                 this.returnValue = ''">
  <form method="dialog">
    <h3>Rename file</h3>
    <label>
      New name
      <input name="filename" required value="untitled.txt">
    </label>
    <label>
      Encoding
      <select name="encoding">
        <option>UTF-8</option>
        <option>ISO-8859-1</option>
      </select>
    </label>
    <label><input type="checkbox" name="open" checked> Open after renaming</label>
    <div class="dialog__buttons">
      <button value="ok" class="fancy-button">Rename</button>
      <button value="cancel" class="fancy-button secondary" formnovalidate>Cancel</button>
    </div>
  </form>
</dialog>

<p>Form data: <output id="rename-result">–</output></p>
