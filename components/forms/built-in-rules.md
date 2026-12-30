<form class="form"
      onsubmit="event.preventDefault(); this.querySelector('output').value = 'Project created'">
  <fieldset class="form__fields">
    <legend>Project</legend>
    <label for="project-name">Name</label>
    <input id="project-name" name="name" required>
    <label for="project-mail">Contact</label>
    <input id="project-mail" name="mail" type="email" placeholder="name@example.com">
    <label for="project-version">Version</label>
    <input id="project-version" name="version" value="1.0" pattern="\d+\.\d+\.\d+"
           title="Three numbers, such as 1.0.0">
    <label for="project-copies">Backups</label>
    <input id="project-copies" name="copies" type="number" min="1" max="10" value="3">
  </fieldset>
  <footer>
    <button class="fancy-button">Create</button>
  </footer>
  <p>Result: <output>–</output></p>
</form>
