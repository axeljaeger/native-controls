<form class="rating-form"
      onsubmit="event.preventDefault();
                this.querySelector('output').value = JSON.stringify(Object.fromEntries(new FormData(this)))">
  <label for="page-rating">How do you like this page?</label>
  <rating-input id="page-rating" name="rating" required></rating-input>
  <label>
    Comment
    <input name="comment">
  </label>
  <div class="rating-form__buttons">
    <button class="fancy-button">Send</button>
    <button type="reset" class="fancy-button secondary">Reset</button>
  </div>
  <p>Form data: <output>–</output></p>
</form>
