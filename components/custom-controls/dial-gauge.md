<div class="gauge-demo">
  <dial-gauge id="engine-gauge" label="Engine temperature" value="60" max="120" high="100"></dial-gauge>
  <label>
    Temperature
    <input type="range" min="0" max="120" value="60"
           oninput="document.getElementById('engine-gauge').value = this.value">
  </label>
</div>
