<form class="button-row" onsubmit="event.preventDefault(); this.querySelector('output').value = 'Submitted: ' + this.elements.name.value">
  <input class="native-button" name="name" value="Draft" aria-label="Name">
  <button class="native-button" type="submit">Submit</button>
  <button class="native-button" type="reset">Reset</button>
  <button class="native-button" type="button">Plain button</button>
  <output></output>
</form>
