<canvas id="solar-canvas" class="solar" content="drawable" aria-label="Solar system">
  <button drawable class="planet-label" data-orbit="2" data-days="88" data-size="0.2" data-color="#a8a29e" popovertarget="planet-mercury">Mercury</button>
  <button drawable class="planet-label" data-orbit="3" data-days="225" data-size="0.35" data-color="#fcd34d" popovertarget="planet-venus">Venus</button>
  <button drawable class="planet-label" data-orbit="4.2" data-days="365" data-size="0.38" data-color="#3b82f6" popovertarget="planet-earth">Earth</button>
  <button drawable class="planet-label" data-orbit="5.4" data-days="687" data-size="0.28" data-color="#ef4444" popovertarget="planet-mars">Mars</button>
  <button drawable class="planet-label" data-orbit="7.5" data-days="4333" data-size="0.8" data-color="#f59e0b" popovertarget="planet-jupiter">Jupiter</button>
</canvas>

<button class="fancy-button secondary with-icon" id="solar-pause">
  <span class="material-icons" aria-hidden="true">pause</span> Pause
</button>

<div id="planet-mercury" class="planet-card" popover>
  <strong>Mercury</strong>
  <dl><dt>Diameter</dt><dd>4,879 km</dd><dt>Year</dt><dd>88 days</dd></dl>
</div>
<div id="planet-venus" class="planet-card" popover>
  <strong>Venus</strong>
  <dl><dt>Diameter</dt><dd>12,104 km</dd><dt>Year</dt><dd>225 days</dd></dl>
</div>
<div id="planet-earth" class="planet-card" popover>
  <strong>Earth</strong>
  <dl><dt>Diameter</dt><dd>12,742 km</dd><dt>Year</dt><dd>365 days</dd></dl>
</div>
<div id="planet-mars" class="planet-card" popover>
  <strong>Mars</strong>
  <dl><dt>Diameter</dt><dd>6,779 km</dd><dt>Year</dt><dd>687 days</dd></dl>
</div>
<div id="planet-jupiter" class="planet-card" popover>
  <strong>Jupiter</strong>
  <dl><dt>Diameter</dt><dd>139,820 km</dd><dt>Year</dt><dd>11.9 years</dd></dl>
</div>
