<label class="value-row">Brightness <input type="range" class="accent-range" min="0" max="100" value="60"></label>
<label class="value-row">
  Volume
  <input type="range" class="slider" min="0" max="100" value="40" style="--fill: 0.4"
         oninput="this.style.setProperty('--fill', (this.value - this.min) / (this.max - this.min))">
</label>
