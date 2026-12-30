<form id="account-form" class="form"
      onsubmit="event.preventDefault(); this.querySelector('output').value = 'Account added'">
  <fieldset class="form__fields">
    <legend>Mail account</legend>
    <label for="account-name">Account name</label>
    <input id="account-name" name="name" required autocomplete="off"
           data-value-missing="Give the account a name so you can find it again."
           aria-describedby="account-name-error">
    <small id="account-name-error" class="form__error"></small>
    <label for="account-mail">Email</label>
    <input id="account-mail" name="mail" type="email" required autocomplete="off"
           data-value-missing="Enter the address that you want to receive mail for."
           data-type-mismatch="This address is not complete, it should look like name@example.com."
           aria-describedby="account-mail-error">
    <small id="account-mail-error" class="form__error"></small>
    <label for="account-type">Type</label>
    <select id="account-type" name="type" required aria-describedby="account-type-error">
      <option value="">Choose…</option>
      <option>IMAP</option>
      <option>POP3</option>
    </select>
    <small id="account-type-error" class="form__error"></small>
  </fieldset>
  <footer>
    <button class="fancy-button">Add account</button>
    <button type="reset" class="fancy-button secondary">Reset</button>
  </footer>
  <p>Result: <output>–</output></p>
</form>
