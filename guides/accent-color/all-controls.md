<form class="accent-demo" onsubmit="event.preventDefault()">
  <label>Accent color
    <input type="color" value="#8b5cf6" oninput="this.form.style.accentColor = this.value">
  </label>
  <label>Checkbox <input type="checkbox" checked></label>
  <label>Radio button <input type="radio" checked></label>
  <label>Slider <input type="range" value="60"></label>
  <label>Progress bar <progress max="100" value="60">60 %</progress></label>
  <label>Busy indicator <progress>Working…</progress></label>
  <label>Native switch <input type="checkbox" switch checked></label>
</form>
