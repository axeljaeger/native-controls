<form class="accent-own" onsubmit="event.preventDefault()">
  <label>Accent color
    <input type="color" value="#8b5cf6" oninput="this.form.style.accentColor = this.value">
  </label>
  <label><input type="checkbox" checked> Native checkbox</label>
  <label class="accent-chip"><input type="checkbox" checked> Own toggle</label>
  <button class="accent-button">Own button</button>
</form>
