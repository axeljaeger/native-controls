<form class="state-form error-form" onsubmit="event.preventDefault()">
  <label for="error-name">Project name</label>
  <input id="error-name" class="state-field" name="project" autocomplete="off"
         required aria-describedby="error-name-hint"
         oninput="this.setCustomValidity(
           this.value.toLowerCase() === 'demo' ? 'This name is already taken.' : '')">
  <small id="error-name-hint">Required. The name “demo” is already taken.</small>
  <button class="state-button">Create</button>
</form>
