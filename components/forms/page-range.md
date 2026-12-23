<form class="form"
      oninput="const { from, to } = this.elements;
               to.setCustomValidity(to.valueAsNumber < from.valueAsNumber
                 ? 'The last page must not be before the first page.' : '')"
      onsubmit="event.preventDefault();
                this.querySelector('output').value = `Printing pages ${this.elements.from.value} to ${this.elements.to.value}`">
  <div class="form__fields">
    <label for="print-from">From page</label>
    <input id="print-from" name="from" type="number" min="1" max="20" value="5" required>
    <label for="print-to">To page</label>
    <input id="print-to" name="to" type="number" min="1" max="20" value="8" required>
  </div>
  <div class="form__buttons">
    <button class="fancy-button">Print</button>
  </div>
  <p>Result: <output>–</output></p>
</form>
