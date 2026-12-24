<div class="inert-demo">
  <label>
    <input type="checkbox" onchange="this.closest('.inert-demo').querySelector('.inert-demo__panel').inert = !this.checked">
    Use a proxy server
  </label>
  <div class="inert-demo__panel" inert>
    <label>Address <input name="proxy"></label>
    <a href="#skip-a-part-of-the-window">What is a proxy?</a>
    <button class="focus-button">Test</button>
  </div>
</div>
