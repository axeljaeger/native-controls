<label>
  <input type="checkbox" onchange="document.getElementById('rating-fieldset').disabled = this.checked">
  Disable the fieldset
</label>
<fieldset id="rating-fieldset" class="rating-fieldset">
  <legend>Rate the coffee</legend>
  <rating-input name="coffee" value="4"></rating-input>
</fieldset>
