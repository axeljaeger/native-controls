<form class="inspector-scene" autocomplete="off"
      oninput="const { name, value, nextElementSibling } = event.target;
               this.style.setProperty('--' + name, value);
               if (nextElementSibling?.matches('output')) nextElementSibling.value = value"
      onreset="this.removeAttribute('style')">
  <div class="viewport">
    <div class="actor-shadow"></div>
    <div class="actor" role="img" aria-label="Little creature, the object being edited"></div>
    <div class="transport">
      <label class="play" title="Play"><input type="checkbox" name="play" aria-label="Play"></label>
      <div class="timeline"></div>
    </div>
  </div>
  <div class="anim-inspector" role="group" aria-label="Inspector">
    <header>
      <span>Pebble</span>
      <button type="reset">Reset</button>
    </header>
    <details class="transform" open>
      <summary data-icon="open_with">Transform</summary>
      <fieldset class="row">
        <legend>Location</legend>
        <div class="joined">
          <label class="number-field">X <input type="number" name="x" value="0" step="5"></label>
          <label class="number-field">Y <input type="number" name="y" value="0" step="5"></label>
          <label class="number-field">Z <input type="number" name="z" value="0" step="5" max="300"></label>
        </div>
        <input class="key" type="checkbox" name="key-location" aria-label="Animate location" title="Animate location">
      </fieldset>
      <div class="row">
        <label class="scrub-field">Rotation
          <input type="range" name="rotation" min="-180" max="180" value="0">
          <output aria-hidden="true" data-unit="°">0</output>
        </label>
        <input class="key" type="checkbox" name="key-rotation" aria-label="Animate rotation" title="Animate rotation">
      </div>
      <div class="row">
        <label class="scrub-field">Scale
          <input type="range" name="size" min="20" max="180" value="100">
          <output aria-hidden="true" data-unit="%">100</output>
        </label>
        <input class="key" type="checkbox" name="key-size" aria-label="Animate scale" title="Animate scale" checked>
      </div>
    </details>
    <details class="look" open>
      <summary data-icon="palette">Look</summary>
      <fieldset class="row">
        <legend>Shape</legend>
        <div class="joined">
          <label class="choice"><input type="radio" name="shape" value="pebble" checked>Pebble</label>
          <label class="choice"><input type="radio" name="shape" value="drop">Drop</label>
          <label class="choice"><input type="radio" name="shape" value="block">Block</label>
        </div>
      </fieldset>
      <div class="row">
        <label class="color-field">Color
          <input type="color" name="tint" value="#8fd3c1">
          <output aria-hidden="true">#8fd3c1</output>
        </label>
      </div>
      <div class="row">
        <label class="scrub-field">Gloss
          <input type="range" name="gloss" min="0" max="100" value="60">
          <output aria-hidden="true" data-unit="%">60</output>
        </label>
      </div>
    </details>
    <details class="motion" open>
      <summary data-icon="animation">Motion</summary>
      <div class="row">
        <label class="scrub-field">Duration
          <input type="range" name="duration" min="0.2" max="4" step="0.1" value="1.6">
          <output aria-hidden="true" data-unit=" s">1.6</output>
        </label>
      </div>
      <div class="row">
        <label class="select-field">Easing
          <select name="easing">
            <option value="ease-in-out">Smooth</option>
            <option value="linear">Linear</option>
            <option value="cubic-bezier(.5, -.6, .5, 1.6)">Overshoot</option>
            <option value="steps(6)">Stop motion</option>
          </select>
        </label>
      </div>
    </details>
    <details class="display">
      <summary data-icon="visibility">Display</summary>
      <label class="check-field"><input type="checkbox" name="grid" checked>Floor grid</label>
      <label class="check-field"><input type="checkbox" name="shadow" checked>Shadow</label>
      <label class="check-field"><input type="checkbox" name="outline">Outline</label>
    </details>
  </div>
</form>
