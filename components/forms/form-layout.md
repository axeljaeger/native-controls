<form class="form"
      onsubmit="event.preventDefault();
                this.querySelector('output').value = JSON.stringify(Object.fromEntries(new FormData(this)))">
  <fieldset class="form__fields">
    <legend>Server</legend>
    <label for="server-host">Host</label>
    <input id="server-host" name="host" value="localhost">
    <label for="server-port">Port</label>
    <input id="server-port" name="port" type="number" min="1" max="65535" value="8080">
    <label class="form__check"><input name="tls" type="checkbox" checked> Encrypt the connection</label>
  </fieldset>
  <fieldset class="form__fields">
    <legend>Log file</legend>
    <label for="log-level">Level</label>
    <select id="log-level" name="level">
      <option>Errors</option>
      <option selected>Warnings</option>
      <option>Everything</option>
    </select>
    <label for="log-comment">Comment</label>
    <textarea id="log-comment" name="comment" rows="2"></textarea>
  </fieldset>
  <div class="form__buttons">
    <button class="fancy-button">Apply</button>
    <button type="reset" class="fancy-button secondary">Reset</button>
  </div>
  <p>Form data: <output>–</output></p>
</form>
