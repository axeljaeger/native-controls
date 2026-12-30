<label>
  <input type="checkbox" onchange="document.getElementById('proxy-settings').inert = !this.checked">
  Use a proxy server
</label>
<fieldset id="proxy-settings" class="proxy-settings" aria-label="Proxy server" inert>
  <label>Address <input name="proxy"></label>
  <a href="#skip-a-part-of-the-window">What is a proxy?</a>
  <button class="focus-button">Test</button>
</fieldset>
