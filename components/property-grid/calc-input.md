<form id="part-form" class="property-grid" aria-label="Part"
      onsubmit="event.preventDefault();
                this.querySelector('output').value = JSON.stringify(Object.fromEntries(new FormData(this)))">
  <details open>
    <summary>Dimensions</summary>
    <label for="part-width">Width</label>
    <input id="part-width" name="width" value="2 * (10mm + 1in)" data-unit="mm" data-min="1"
           required autocomplete="off" autocapitalize="off" spellcheck="false">
    <label for="part-height">Height</label>
    <input id="part-height" name="height" value="100 / 3" data-unit="mm" data-min="1"
           required autocomplete="off" autocapitalize="off" spellcheck="false">
    <label for="part-depth">Depth</label>
    <input id="part-depth" name="depth" value="12 mm" data-unit="mm" data-min="1"
           required autocomplete="off" autocapitalize="off" spellcheck="false">
  </details>
  <div class="property-grid__footer">
    <button class="fancy-button">Apply</button>
    <output>–</output>
  </div>
</form>
