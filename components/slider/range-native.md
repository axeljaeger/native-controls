<form oninput="this.elements.percent.value = this.elements.zoom.value + ' %'; this.querySelector('progress').value = this.elements.zoom.value">
  <label class="value-row">
    Zoom
    <input type="range" name="zoom" min="0" max="200" step="25" value="100" list="zoom-steps">
    <output name="percent" for="zoom">100 %</output>
  </label>
  <datalist id="zoom-steps">
    <option value="0"></option><option value="50"></option><option value="100"></option>
    <option value="150"></option><option value="200"></option>
  </datalist>
  <label class="value-row">Same value as progress <progress max="200" value="100"></progress></label>
</form>
