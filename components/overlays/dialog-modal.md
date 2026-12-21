<button class="fancy-button" commandfor="save-dialog" command="show-modal">Close document…</button>

<dialog id="save-dialog" class="dialog" closedby="any"
        onclose="document.getElementById('save-result').value = this.returnValue || 'dismissed';
                 this.returnValue = ''">
  <form method="dialog">
    <h3>Save changes?</h3>
    <p>Your changes will be lost if you don't save them.</p>
    <div class="dialog__buttons">
      <!-- First button in the source = default button (Enter). CSS reverses the visual order. -->
      <button value="save" class="fancy-button" autofocus>Save</button>
      <button value="cancel" class="fancy-button secondary">Cancel</button>
      <button value="discard" class="fancy-button danger">Don't save</button>
    </div>
  </form>
</dialog>

<p>Result: <output id="save-result">–</output></p>
