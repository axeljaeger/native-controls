<form class="form form--highlight"
      onsubmit="event.preventDefault(); this.querySelector('output').value = 'User added'">
  <fieldset class="form__fields">
    <legend>User</legend>
    <label for="user-login">Login</label>
    <input id="user-login" name="login" required pattern="[a-z0-9]{3,}"
           autocomplete="off" aria-describedby="user-login-hint">
    <small id="user-login-hint" class="form__hint">At least 3 characters, only a–z and digits</small>
    <label for="user-mail">Email</label>
    <input id="user-mail" name="mail" type="email" required
           autocomplete="off" aria-describedby="user-mail-hint">
    <small id="user-mail-hint" class="form__hint">A complete address, such as name@example.com</small>
    <label for="user-phone">Phone</label>
    <input id="user-phone" name="phone" type="tel" autocomplete="off">
  </fieldset>
  <footer>
    <button class="fancy-button">Add user</button>
  </footer>
  <p>Result: <output>–</output></p>
</form>
