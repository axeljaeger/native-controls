<div class="sketch">
  <canvas id="sketch-canvas" class="sketch__canvas" width="640" height="320"
          aria-label="Drawing area. Draw with the mouse, a pen or a finger."></canvas>

  <div class="sketch__toolbar" role="toolbar" aria-label="Drawing tools">
    <label class="toolbar-toggle"><input type="radio" name="sketch-color" value="#3b82f6" checked aria-label="Blue"><span class="swatch" style="background: #3b82f6"></span></label>
    <label class="toolbar-toggle"><input type="radio" name="sketch-color" value="#ef4444" aria-label="Red"><span class="swatch" style="background: #ef4444"></span></label>
    <label class="toolbar-toggle"><input type="radio" name="sketch-color" value="#22c55e" aria-label="Green"><span class="swatch" style="background: #22c55e"></span></label>
    <button class="toolbar-button" id="sketch-clear" aria-label="Clear">
      <span class="material-icons" aria-hidden="true">delete</span>
    </button>
  </div>
</div>
